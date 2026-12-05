#!/usr/bin/env python3
"""
Single Kundli Chart Calculation using Swiss Ephemeris
Calculates: Ascendant, all planet positions, whole-sign houses, nakshatra, doshas, metadata
"""
import sys
import json
import math
from datetime import datetime, timedelta

try:
    import swisseph as swe
except ImportError:
    print(json.dumps({"error": "pyswisseph not installed. Run: pip install pyswisseph"}))
    sys.exit(1)

# Vedic zodiac signs (sidereal, Lahiri ayanamsa)
SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio',
         'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces']
SIGN_GLYPHS = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓']

# 27 Nakshatras
NAKSHATRAS = [
    'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashirsha', 'Ardra', 'Punarvasu',
    'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra',
    'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha', 'Uttara Ashadha',
    'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'
]

# Planet data: (planet_name, glyph, swisseph_id)
PLANET_DATA = [
    ('Sun', '☀️', swe.SUN),
    ('Moon', '🌙', swe.MOON),
    ('Mars', '♂️', swe.MARS),
    ('Mercury', '⚿', swe.MERCURY),
    ('Jupiter', '♃', swe.JUPITER),
    ('Venus', '♀️', swe.VENUS),
    ('Saturn', '♄', swe.SATURN),
    ('Rahu', '☊', swe.MEAN_NODE),
    ('Ketu', '☋', swe.MEAN_NODE),
]

# City database for resolving place name to lat, lon, timezone
CITIES_DB = {
    'surat': {'lat': 21.1959, 'lon': 72.8302, 'timezone': 'Asia/Kolkata', 'name': 'Surat, India'},
    'new delhi': {'lat': 28.6139, 'lon': 77.2090, 'timezone': 'Asia/Kolkata', 'name': 'New Delhi, India'},
    'delhi': {'lat': 28.6139, 'lon': 77.2090, 'timezone': 'Asia/Kolkata', 'name': 'New Delhi, India'},
    'mumbai': {'lat': 19.0760, 'lon': 72.8777, 'timezone': 'Asia/Kolkata', 'name': 'Mumbai, India'},
    'bangalore': {'lat': 12.9716, 'lon': 77.5946, 'timezone': 'Asia/Kolkata', 'name': 'Bangalore, India'},
    'bengaluru': {'lat': 12.9716, 'lon': 77.5946, 'timezone': 'Asia/Kolkata', 'name': 'Bengaluru, India'},
    'chennai': {'lat': 13.0827, 'lon': 80.2707, 'timezone': 'Asia/Kolkata', 'name': 'Chennai, India'},
    'kolkata': {'lat': 22.5726, 'lon': 88.3639, 'timezone': 'Asia/Kolkata', 'name': 'Kolkata, India'},
    'hyderabad': {'lat': 17.3850, 'lon': 78.4867, 'timezone': 'Asia/Kolkata', 'name': 'Hyderabad, India'},
    'ahmedabad': {'lat': 23.0225, 'lon': 72.5714, 'timezone': 'Asia/Kolkata', 'name': 'Ahmedabad, India'},
    'pune': {'lat': 18.5204, 'lon': 73.8567, 'timezone': 'Asia/Kolkata', 'name': 'Pune, India'},
    'jaipur': {'lat': 26.9124, 'lon': 75.7873, 'timezone': 'Asia/Kolkata', 'name': 'Jaipur, India'},
    'london': {'lat': 51.5074, 'lon': -0.1278, 'timezone': 'Europe/London', 'name': 'London, UK'},
    'new york': {'lat': 40.7128, 'lon': -74.0060, 'timezone': 'America/New_York', 'name': 'New York, USA'},
    'dubai': {'lat': 25.2048, 'lon': 55.2708, 'timezone': 'Asia/Dubai', 'name': 'Dubai, UAE'},
    'singapore': {'lat': 1.3521, 'lon': 103.8198, 'timezone': 'Asia/Singapore', 'name': 'Singapore'},
}

# Set Lahiri ayanamsa
swe.set_sid_mode(swe.SIDM_LAHIRI)


def julian_day(date_str: str, time_str: str, tz_offset_hours: float = 5.5) -> float:
    dt = datetime.strptime(f"{date_str} {time_str}", "%Y-%m-%d %H:%M")
    utc_dt = dt - timedelta(hours=tz_offset_hours)
    jd = swe.julday(utc_dt.year, utc_dt.month, utc_dt.day,
                    utc_dt.hour + utc_dt.minute / 60.0 + utc_dt.second / 3600.0)
    return jd


def get_planet_longitude(jd: float, planet_id: int) -> float:
    pos = swe.calc_ut(jd, planet_id)[0]
    return pos[0] % 360


def get_sign(longitude: float) -> dict:
    idx = int(longitude // 30) % 12
    return {"name": SIGNS[idx], "index": idx, "glyph": SIGN_GLYPHS[idx],
            "degree_in_sign": round(longitude % 30, 2)}


def get_nakshatra(longitude: float) -> dict:
    nakshatra_span = 360.0 / 27
    idx = int(longitude // nakshatra_span) % 27
    degree_in_nakshatra = longitude % nakshatra_span
    pada_span = nakshatra_span / 4
    pada = int(degree_in_nakshatra // pada_span) + 1
    return {"name": NAKSHATRAS[idx], "index": idx, "pada": pada}


def get_whole_sign_house(planet_sign_idx: int, asc_sign_index: int) -> int:
    return ((planet_sign_idx - asc_sign_index) % 12) + 1


def house_sign(house_num: int, asc_sign_index: int) -> dict:
    idx = (asc_sign_index + house_num - 1) % 12
    return {"name": SIGNS[idx], "index": idx, "glyph": SIGN_GLYPHS[idx]}


def calculate_chart(name: str, dob: str, tob: str, place: str, lat: float, lon: float, tz_str: str) -> dict:
    tz_offsets = {
        'Asia/Kolkata': 5.5,
        'IST': 5.5,
        'Europe/London': 0.0,
        'America/New_York': -5.0,
        'Asia/Dubai': 4.0,
        'Asia/Singapore': 8.0,
        'UTC': 0.0,
    }
    tz_offset = tz_offsets.get(tz_str, 5.5)

    jd = julian_day(dob, tob, tz_offset)

    houses_data = swe.houses(jd, lat, lon, b'P')
    ascendant = houses_data[1][0] % 360
    asc_sign = get_sign(ascendant)

    planets = []
    for p_name, glyph, planet_id in PLANET_DATA:
        if p_name == 'Rahu':
            rahu_pos = swe.calc_ut(jd, swe.MEAN_NODE)[0]
            rahu_lon = rahu_pos[0] % 360
            sign = get_sign(rahu_lon)
            nakshatra = get_nakshatra(rahu_lon)
            house = get_whole_sign_house(sign['index'], asc_sign['index'])
            planets.append({
                "name": "Rahu",
                "glyph": glyph,
                "sign": sign['name'],
                "sign_glyph": sign['glyph'],
                "nakshatra": nakshatra,
                "house": house,
                "longitude": round(rahu_lon, 4),
                "degree_in_sign": sign['degree_in_sign']
            })
        elif p_name == 'Ketu':
            rahu_pos = swe.calc_ut(jd, swe.MEAN_NODE)[0]
            rahu_lon = rahu_pos[0] % 360
            ketu_lon = (rahu_lon + 180) % 360
            sign = get_sign(ketu_lon)
            nakshatra = get_nakshatra(ketu_lon)
            house = get_whole_sign_house(sign['index'], asc_sign['index'])
            planets.append({
                "name": "Ketu",
                "glyph": glyph,
                "sign": sign['name'],
                "sign_glyph": sign['glyph'],
                "nakshatra": nakshatra,
                "house": house,
                "longitude": round(ketu_lon, 4),
                "degree_in_sign": sign['degree_in_sign']
            })
        else:
            lon_val = get_planet_longitude(jd, planet_id)
            sign = get_sign(lon_val)
            nakshatra = get_nakshatra(lon_val)
            house = get_whole_sign_house(sign['index'], asc_sign['index'])
            planets.append({
                "name": p_name,
                "glyph": glyph,
                "sign": sign['name'],
                "sign_glyph": sign['glyph'],
                "nakshatra": nakshatra,
                "house": house,
                "longitude": round(lon_val, 4),
                "degree_in_sign": sign['degree_in_sign']
            })

    planet_order = {'Sun': 0, 'Moon': 1, 'Mars': 2, 'Mercury': 3, 'Jupiter': 4, 'Venus': 5, 'Saturn': 6, 'Rahu': 7, 'Ketu': 8}
    planets.sort(key=lambda p: planet_order.get(p['name'], 99))

    mars = next((p for p in planets if p['name'] == 'Mars'), None)
    mangal_dosha = mars and mars['house'] in [1, 4, 7, 8, 12]

    houses = []
    for i in range(1, 13):
        h_sign = house_sign(i, asc_sign['index'])
        houses.append({
            "house": i,
            "sign": h_sign['name'],
            "glyph": h_sign['glyph'],
            "index": h_sign['index']
        })

    moon = next((p for p in planets if p['name'] == 'Moon'), None)
    moon_nakshatra = moon['nakshatra'] if moon else None

    utc_dt = datetime.strptime(f"{dob} {tob}", "%Y-%m-%d %H:%M") - timedelta(hours=tz_offset)

    return {
        "name": name,
        "dob": dob,
        "tob": tob,
        "place": place,
        "lat": lat,
        "lon": lon,
        "timezone": tz_str,
        "utc_time": utc_dt.strftime("%Y-%m-%d %H:%M:%S UTC"),
        "jd": round(jd, 4),
        "engine": "Swiss Ephemeris (pyswisseph)",
        "settings": {
            "zodiac": "Sidereal",
            "ayanamsa": "Lahiri",
            "lunar_node": "Mean Node",
            "house_system": "Whole Sign Rashi"
        },
        "ascendant": {
            "longitude": round(ascendant, 4),
            "sign": asc_sign,
            "degree_in_sign": round(ascendant % 30, 2)
        },
        "planets": planets,
        "houses": houses,
        "moon": moon,
        "moon_nakshatra": moon_nakshatra,
        "mangal_dosha": mangal_dosha,
        "source": "swisseph",
    }


def main():
    try:
        raw_input = sys.stdin.read()
        input_data = json.loads(raw_input) if raw_input.strip() else {}
    except Exception as e:
        print(json.dumps({"error": f"Invalid JSON input: {str(e)}"}))
        sys.exit(1)

    dob = input_data.get("dob")
    tob = input_data.get("tob")
    if not dob or not tob:
        print(json.dumps({"error": "Date of birth (dob) and time of birth (tob) are required"}))
        sys.exit(1)

    name = input_data.get("name", "Native")
    place_input = input_data.get("place", "Surat, India").strip()

    # Resolve place name from CITIES_DB if available
    place_key = place_input.lower()
    city_info = None
    for k, v in CITIES_DB.items():
        if k in place_key or place_key in k:
            city_info = v
            break

    if city_info:
        lat = city_info['lat']
        lon = city_info['lon']
        tz = city_info['timezone']
        place = city_info['name']
    else:
        # Fallback to provided lat/lon or default Surat coordinates
        lat = float(input_data.get("lat", 21.1959))
        lon = float(input_data.get("lon", 72.8302))
        tz = input_data.get("timezone", "Asia/Kolkata")
        place = place_input

    try:
        chart = calculate_chart(name, dob, tob, place, lat, lon, tz)
    except Exception as e:
        print(json.dumps({"error": f"Swiss Ephemeris calculation error: {str(e)}"}))
        sys.exit(1)

    print(json.dumps(chart, ensure_ascii=False))


if __name__ == "__main__":
    main()
