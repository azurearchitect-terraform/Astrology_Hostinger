#!/usr/bin/env python3
"""
Swiss Ephemeris Vedic Astrology Calculations
Calculates: Moon sign, Nakshatra + Pada, Mangal Dosha, 36-Guna Milan
"""
import sys
import json
import math
from datetime import datetime, timezone, timedelta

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

# Planet IDs in Swiss Ephemeris
PLANET_SUN = swe.SUN
PLANET_MOON = swe.MOON
PLANET_MARS = swe.MARS

# Set Lahiri ayanamsa (sidereal zodiac used in Vedic astrology)
swe.set_sid_mode(swe.SIDM_LAHIRI)


def julian_day(date_str: str, time_str: str) -> float:
    """Convert YYYY-MM-DD + HH:MM to Julian Day (assumes IST/UTC+5:30)"""
    dt = datetime.strptime(f"{date_str} {time_str}", "%Y-%m-%d %H:%M")
    # Convert IST to UTC (subtract 5 hours 30 minutes)
    utc_dt = dt - timedelta(hours=5, minutes=30)
    return swe.julday(utc_dt.year, utc_dt.month, utc_dt.day,
                      utc_dt.hour + utc_dt.minute / 60.0)


def get_planet_longitude(jd: float, planet_id: int) -> float:
    """Get planet longitude in sidereal zodiac (0-360)"""
    pos = swe.calc_ut(jd, planet_id)[0]
    return pos[0] % 360


def get_sign(longitude: float) -> dict:
    """Get zodiac sign from longitude"""
    idx = int(longitude // 30) % 12
    return {"name": SIGNS[idx], "index": idx, "glyph": SIGN_GLYPHS[idx],
            "degree_in_sign": round(longitude % 30, 2)}


def get_nakshatra(longitude: float) -> dict:
    """Get nakshatra and pada from Moon longitude"""
    nakshatra_span = 360.0 / 27  # 13°20'
    idx = int(longitude // nakshatra_span) % 27
    degree_in_nakshatra = longitude % nakshatra_span
    pada_span = nakshatra_span / 4  # 3°20'
    pada = int(degree_in_nakshatra // pada_span) + 1
    return {"name": NAKSHATRAS[idx], "index": idx, "pada": pada}


def get_house(longitude: float, ascendant_longitude: float) -> int:
    """Get house number (1-12) from planet longitude and ascendant"""
    diff = (longitude - ascendant_longitude) % 360
    return int(diff // 30) + 1


def calculate_chart(dob: str, tob: str, place: str) -> dict:
    """Calculate full birth chart for a person"""
    jd = julian_day(dob, tob)
    
    # Get Ascendant (Lagna) using Placidus houses
    houses_data = swe.houses(jd, 0, 0, b'P')
    ascendant = houses_data[0][0]
    
    # Planetary positions
    sun = get_planet_longitude(jd, PLANET_SUN)
    moon = get_planet_longitude(jd, PLANET_MOON)
    mars = get_planet_longitude(jd, PLANET_MARS)
    
    sun_sign = get_sign(sun)
    moon_sign = get_sign(moon)
    mars_sign = get_sign(mars)
    
    moon_nakshatra = get_nakshatra(moon)
    
    # Mangal Dosha: Mars in 1st, 4th, 7th, 8th, or 12th house from Lagna
    mars_house = get_house(mars, ascendant)
    mangal_dosha = mars_house in [1, 4, 7, 8, 12]
    
    return {
        "jd": round(jd, 4),
        "ascendant": round(ascendant, 4),
        "sun": sun_sign,
        "moon": moon_sign,
        "mars": mars_sign,
        "mars_house": mars_house,
        "moon_nakshatra": moon_nakshatra,
        "mangal_dosha": mangal_dosha,
        "sun_longitude": round(sun, 4),
        "moon_longitude": round(moon, 4),
        "mars_longitude": round(mars, 4),
    }


def guna_milan(chart_a: dict, chart_b: dict) -> dict:
    """Full 36-Guna Milan (Ashtakoota)"""
    
    moon_a = chart_a["moon"]["index"]
    moon_b = chart_b["moon"]["index"]
    nak_a = chart_a["moon_nakshatra"]["index"]
    nak_b = chart_b["moon_nakshatra"]["index"]
    
    # 1. Varna (1 point) - based on Moon sign
    varna_map = {
        0: 'Shudra', 1: 'Kshatriya', 2: 'Vaishya', 3: 'Brahmin',
        4: 'Kshatriya', 5: 'Shudra', 6: 'Brahmin', 7: 'Vaishya',
        8: 'Kshatriya', 9: 'Vaishya', 10: 'Shudra', 11: 'Brahmin'
    }
    varna_a = varna_map.get(moon_a, 'Shudra')
    varna_b = varna_map.get(moon_b, 'Shudra')
    varna_points = 1 if varna_a == varna_b else 0
    
    # 2. Vashya (2 points)
    vashya_points = 2 if abs(moon_a - moon_b) in [0, 1, 5, 7] else 0
    
    # 3. Tara (3 points) - nakshatra counting
    tara_count = (nak_b - nak_a) % 27 + 1
    tara_map = {1: 3, 2: 0, 3: 1.5, 4: 0, 5: 3, 6: 0, 7: 1.5, 8: 0, 9: 3}
    tara_points = tara_map.get(tara_count, 0)
    
    # 4. Yoni (4 points)
    yoni_groups = [0, 1, 2, 3, 4, 0, 1, 2, 3, 4, 0, 1, 2, 3, 4,
                   0, 1, 2, 3, 4, 0, 1, 2, 3, 4, 0, 1, 2, 3]
    yoni_a = yoni_groups[nak_a]
    yoni_b = yoni_groups[nak_b]
    yoni_points = 4 if yoni_a == yoni_b else (2 if abs(yoni_a - yoni_b) <= 1 else 0)
    
    # 5. Graha Maitri (5 points) - sign friendship
    sign_diff = (moon_b - moon_a) % 12
    maitri_points = 5 if sign_diff in [0, 4, 8] else (2.5 if sign_diff in [1, 5, 7] else 0)
    
    # 6. Gana (6 points) - temperament
    gana_map = {
        0: 'Deva', 1: 'Manava', 2: 'Rakshasa', 3: 'Manava', 4: 'Rakshasa', 5: 'Deva',
        6: 'Manava', 7: 'Deva', 8: 'Rakshasa', 9: 'Manava', 10: 'Deva', 11: 'Manava',
        12: 'Rakshasa', 13: 'Rakshasa', 14: 'Deva', 15: 'Rakshasa', 16: 'Manava', 17: 'Rakshasa',
        18: 'Deva', 19: 'Rakshasa', 20: 'Manava', 21: 'Deva', 22: 'Manava', 23: 'Rakshasa',
        24: 'Rakshasa', 25: 'Manava', 26: 'Deva'
    }
    gana_a = gana_map.get(nak_a, 'Manava')
    gana_b = gana_map.get(nak_b, 'Manava')
    if gana_a == gana_b:
        gana_points = 6
    elif {gana_a, gana_b} == {'Deva', 'Rakshasa'}:
        gana_points = 1
    else:
        gana_points = 0
    
    # 7. Bhakut (7 points) - Moon sign relation
    bhakut_diff = (moon_b - moon_a) % 12
    bhakut_map = {0: 7, 4: 7, 8: 7}
    bhakut_points = bhakut_map.get(bhakut_diff, 0)
    
    # 8. Nadi (8 points) - health/genes
    nadi_map = {0: 'Adi', 1: 'Madhya', 2: 'Antya', 3: 'Adi', 4: 'Madhya', 5: 'Antya',
                6: 'Adi', 7: 'Madhya', 8: 'Antya', 9: 'Adi', 10: 'Madhya', 11: 'Antya',
                12: 'Adi', 13: 'Madhya', 14: 'Antya', 15: 'Adi', 16: 'Madhya', 17: 'Antya',
                18: 'Adi', 19: 'Madhya', 20: 'Antya', 21: 'Adi', 22: 'Madhya', 23: 'Antya',
                24: 'Adi', 25: 'Madhya', 26: 'Antya'}
    nadi_a = nadi_map.get(nak_a, 'Madhya')
    nadi_b = nadi_map.get(nak_b, 'Madhya')
    nadi_points = 8 if nadi_a != nadi_b else 0
    
    total = varna_points + vashya_points + tara_points + yoni_points + maitri_points + gana_points + bhakut_points + nadi_points
    
    rating = round(total / 36 * 5)
    rating = max(1, min(5, rating))
    
    return {
        "varna": {"points": varna_points, "max": 1, "a": varna_a, "b": varna_b},
        "vashya": {"points": vashya_points, "max": 2},
        "tara": {"points": tara_points, "max": 3, "count": tara_count},
        "yoni": {"points": yoni_points, "max": 4},
        "maitri": {"points": maitri_points, "max": 5},
        "gana": {"points": gana_points, "max": 6, "a": gana_a, "b": gana_b},
        "bhakut": {"points": bhakut_points, "max": 7},
        "nadi": {"points": nadi_points, "max": 8, "a": nadi_a, "b": nadi_b},
        "total": round(total, 1),
        "max": 36,
        "rating": rating,
    }


def harmony_text(gunas: float) -> str:
    if gunas >= 27:
        return "Excellent match — strong emotional and karmic bond."
    elif gunas >= 21:
        return "Good match — compatible with minor adjustments."
    elif gunas >= 18:
        return "Average match — understanding and patience needed."
    elif gunas >= 15:
        return "Below average — significant work needed."
    else:
        return "Challenging match — major differences to work through."


def main():
    try:
        input_data = json.loads(sys.stdin.read())
    except Exception as e:
        print(json.dumps({"error": f"Invalid input: {str(e)}"}))
        sys.exit(1)
    
    person_a = input_data.get("personA", {})
    person_b = input_data.get("personB", {})
    
    for label, p in [("Person A", person_a), ("Person B", person_b)]:
        if not p.get("dob") or not p.get("tob"):
            print(json.dumps({"error": f"{label}: date and time of birth required"}))
            sys.exit(1)
    
    try:
        chart_a = calculate_chart(person_a["dob"], person_a["tob"], person_a.get("place", ""))
        chart_b = calculate_chart(person_b["dob"], person_b["tob"], person_b.get("place", ""))
    except Exception as e:
        print(json.dumps({"error": f"Calculation error: {str(e)}"}))
        sys.exit(1)
    
    milan = guna_milan(chart_a, chart_b)
    
    result = {
        "personA": {
            "name": person_a.get("name", "Person A"),
            "moonSign": chart_a["moon"]["name"],
            "moonGlyph": chart_a["moon"]["glyph"],
            "nakshatra": chart_a["moon_nakshatra"]["name"],
            "pada": chart_a["moon_nakshatra"]["pada"],
            "mangalDosha": chart_a["mangal_dosha"],
            "marsHouse": chart_a["mars_house"],
        },
        "personB": {
            "name": person_b.get("name", "Person B"),
            "moonSign": chart_b["moon"]["name"],
            "moonGlyph": chart_b["moon"]["glyph"],
            "nakshatra": chart_b["moon_nakshatra"]["name"],
            "pada": chart_b["moon_nakshatra"]["pada"],
            "mangalDosha": chart_b["mangal_dosha"],
            "marsHouse": chart_b["mars_house"],
        },
        "gunas": milan["total"],
        "max": milan["max"],
        "rating": milan["rating"],
        "harmony": harmony_text(milan["total"]),
        "details": milan,
        "source": "swisseph",
    }
    
    print(json.dumps(result, ensure_ascii=False))


if __name__ == "__main__":
    main()