'use client';

import { useState, useEffect } from 'react';
import { Calendar, Clock, User, Mail, Phone, MessageCircle, CheckCircle2 } from 'lucide-react';
import { formatPrice, AVAILABLE_SLOTS, DURATIONS, CONSULTATION_FORMATS } from '@/data/tarot';

interface TarotBookingFormProps {
  selectedReading?: string;
  selectedDuration?: number;
  onSubmit?: (data: any) => void;
  getPrice?: (readingTypeId: string, duration: number) => number;
}

export function TarotBookingForm({ selectedReading, selectedDuration, onSubmit, getPrice }: TarotBookingFormProps) {
  const [readingType, setReadingType] = useState<string>(selectedReading || '');
  const [duration, setDuration] = useState<number>(selectedDuration || 30);
  const [format, setFormat] = useState<'online' | 'phone' | 'in-person'>('online');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [question, setQuestion] = useState('');
  const [consent, setConsent] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Initialize with preselected values
  useEffect(() => {
    if (selectedReading) setReadingType(selectedReading);
    if (selectedDuration) setDuration(selectedDuration);
  }, [selectedReading, selectedDuration]);

  // Calculate price
  const price = getPrice ? getPrice(readingType, duration) : 0;

  // Validate date (don't allow past dates)
  const today = new Date().toISOString().split('T')[0];
  const isValidDate = date && date >= today;

  // Filter slots based on duration
  const availableSlots = date ? AVAILABLE_SLOTS : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!readingType) {
      setError('Please select a reading type');
      return;
    }
    if (!isValidDate) {
      setError('Please select a valid date (today or later)');
      return;
    }
    if (!slot) {
      setError('Please select a time slot');
      return;
    }
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    if (!email.trim()) {
      setError('Please enter your email');
      return;
    }
    if (!phone.trim()) {
      setError('Please enter your phone number');
      return;
    }
    if (!consent) {
      setError('Please accept the privacy policy and booking terms');
      return;
    }

    setShowSummary(true);
  };

  const handleConfirm = async () => {
    if (!readingType || !date || !slot) return;

    setSubmitting(true);
    setError('');

    try {
      const bookingData = {
        service: 'Tarot',
        readingType,
        dur: duration,
        format,
        date,
        slot,
        name,
        email,
        phone,
        question: question.trim(),
      };

      if (onSubmit) {
        await onSubmit(bookingData);
      } else {
        const response = await fetch('/api/bookings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(bookingData),
        });
        const result = await response.json();
        if (response.ok) {
          setError('');
          setShowSummary(false);
          alert('Booking confirmed! Check your email for payment link.');
        } else {
          setError(result.error || 'Booking failed');
        }
      }
    } catch (err) {
      setError('Unable to complete booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setShowSummary(false);
    setDate('');
    setSlot('');
    setQuestion('');
    setError('');
  };

  if (showSummary) {
    return (
      <div className="glass" style={{ padding: '32px' }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <CheckCircle2 size={48} color="var(--gold)" />
          <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '24px', margin: '16px 0 8px' }}>
            Review Your Booking
          </h3>
        </div>

        <div style={{ display: 'grid', gap: '16px', marginBottom: '24px' }}>
          <div className="glass" style={{ padding: '16px', borderRadius: '12px' }}>
            <div style={{ fontSize: '14px', color: 'var(--muted)', marginBottom: '8px' }}>Reading Type</div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px' }}>
              {readingType || 'Select reading'}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
            <div className="glass" style={{ padding: '16px', borderRadius: '12px' }}>
              <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '4px' }}>Duration</div>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', color: 'var(--gold)' }}>
                {duration} min
              </div>
            </div>
            <div className="glass" style={{ padding: '16px', borderRadius: '12px' }}>
              <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '4px' }}>Format</div>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px' }}>
                {format === 'online' ? 'Video Call' : format === 'phone' ? 'Phone' : 'In-Person'}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
            <div className="glass" style={{ padding: '16px', borderRadius: '12px' }}>
              <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '4px' }}>Date</div>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px' }}>
                {date || 'Select date'}
              </div>
            </div>
            <div className="glass" style={{ padding: '16px', borderRadius: '12px' }}>
              <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '4px' }}>Time</div>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px' }}>
                {slot || 'Select time'}
              </div>
            </div>
          </div>

          <div className="glass" style={{ padding: '16px', borderRadius: '12px' }}>
            <div style={{ fontSize: '14px', color: 'var(--muted)', marginBottom: '8px' }}>Client</div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '16px', marginBottom: '4px' }}>
              {name || 'Your Name'}
            </div>
            <div style={{ fontSize: '14px', color: 'var(--muted)' }}>
              {email} • {phone}
            </div>
          </div>
        </div>

        {error && (
          <div style={{
            padding: '12px',
            borderRadius: '12px',
            background: 'rgba(255, 138, 163, 0.1)',
            border: '1px solid rgba(255, 138, 163, 0.3)',
            color: '#ff8fa3',
            fontSize: '14px',
            marginBottom: '16px',
          }}>
            {error}
          </div>
        )}

        {question && (
          <div style={{
            padding: '16px',
            borderRadius: '12px',
            background: 'rgba(217, 183, 92, 0.08)',
            border: '1px solid rgba(217, 183, 92, 0.22)',
            marginBottom: '16px',
          }}>
            <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '4px' }}>Your Question/Focus</div>
            <div style={{ fontSize: '14px', color: 'var(--text)' }}>"{question}"</div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button
            className="btn btn-line"
            onClick={handleReset}
            disabled={submitting}
          >
            Edit Booking
          </button>
          <button
            className="btn btn-gold"
            onClick={handleConfirm}
            disabled={submitting || price <= 0}
          >
            {submitting ? 'Processing...' : `Confirm Booking - ${price > 0 ? `₹${price.toLocaleString('en-IN')}` : 'Select reading and duration'}`}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="consultation-form">
      {error && (
        <div style={{
          padding: '12px',
          borderRadius: '12px',
          background: 'rgba(255, 138, 163, 0.1)',
          border: '1px solid rgba(255, 138, 163, 0.3)',
          color: '#ff8fa3',
          fontSize: '14px',
          marginBottom: '16px',
        }}>
          {error}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        {/* Reading Type */}
        <div className="field">
          <label htmlFor="reading-type">Reading Type *</label>
          <select
            id="reading-type"
            value={readingType}
            onChange={(e) => setReadingType(e.target.value)}
            required
            style={{
              padding: '13px 16px',
              borderRadius: '14px',
              border: '1px solid var(--line2)',
              background: 'rgba(5, 6, 12, 0.55)',
              color: '#fff',
              fontSize: '15px',
            }}
          >
            <option value="" disabled>Select reading type</option>
            {[
              { id: 'love', title: 'Love & Relationships' },
              { id: 'career', title: 'Career & Purpose' },
              { id: 'growth', title: 'Personal Growth' },
              { id: 'decision', title: 'Decision Guidance' },
              { id: 'yearAhead', title: 'Year-Ahead Reading' },
              { id: 'general', title: 'General Energy' },
            ].map((r) => (
              <option key={r.id} value={r.id}>{r.title}</option>
            ))}
          </select>
        </div>

        {/* Duration */}
        <div className="field">
          <label htmlFor="duration">Duration *</label>
          <select
            id="duration"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            required
            style={{
              padding: '13px 16px',
              borderRadius: '14px',
              border: '1px solid var(--line2)',
              background: 'rgba(5, 6, 12, 0.55)',
              color: '#fff',
              fontSize: '15px',
            }}
          >
            {DURATIONS.map((d) => (
              <option key={d.duration} value={d.duration}>
                {d.duration} min {d.popular && '(Most Popular)'}
              </option>
            ))}
          </select>
        </div>

        {/* Format */}
        <div className="field">
          <label htmlFor="format">Format</label>
          <select
            id="format"
            value={format}
            onChange={(e) => setFormat(e.target.value as any)}
            style={{
              padding: '13px 16px',
              borderRadius: '14px',
              border: '1px solid var(--line2)',
              background: 'rgba(5, 6, 12, 0.55)',
              color: '#fff',
              fontSize: '15px',
            }}
          >
            {CONSULTATION_FORMATS.map((f) => (
              <option key={f.id} value={f.id}>{f.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginTop: '16px' }}>
        {/* Date */}
        <div className="field">
          <label htmlFor="date">Preferred Date *</label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setSlot('');
            }}
            min={today}
            required
            style={{
              padding: '13px 16px',
              borderRadius: '14px',
              border: '1px solid var(--line2)',
              background: 'rgba(5, 6, 12, 0.55)',
              color: '#fff',
              fontSize: '15px',
            }}
          />
        </div>

        {/* Time Slot */}
        <div className="field">
          <label htmlFor="slot">Time Slot *</label>
          <select
            id="slot"
            value={slot}
            onChange={(e) => setSlot(e.target.value)}
            disabled={!isValidDate}
            required
            style={{
              padding: '13px 16px',
              borderRadius: '14px',
              border: '1px solid var(--line2)',
              background: slot ? 'rgba(5, 6, 12, 0.55)' : 'rgba(5, 6, 12, 0.3)',
              color: '#fff',
              fontSize: '15px',
              cursor: slot ? 'pointer' : 'not-allowed',
            }}
          >
            <option value="" disabled selected>Select time slot</option>
            {availableSlots.length > 0 ? (
              availableSlots.map((s) => <option key={s} value={s}>{s}</option>)
            ) : (
              <option value="" disabled>{date ? 'No slots available' : 'Select a date first'}</option>
            )}
          </select>
        </div>
      </div>

      <div style={{ marginTop: '16px' }}>
        <div className="field">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            required
            style={{
              padding: '13px 16px',
              borderRadius: '14px',
              border: '1px solid var(--line2)',
              background: 'rgba(5, 6, 12, 0.55)',
              color: '#fff',
              fontSize: '15px',
            }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginTop: '16px' }}>
          <div className="field">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              required
              style={{
                padding: '13px 16px',
                borderRadius: '14px',
                border: '1px solid var(--line2)',
                background: 'rgba(5, 6, 12, 0.55)',
                color: '#fff',
                fontSize: '15px',
              }}
            />
          </div>

          <div className="field">
            <label htmlFor="phone">Phone Number *</label>
            <input
              type="tel"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              required
              style={{
                padding: '13px 16px',
                borderRadius: '14px',
                border: '1px solid var(--line2)',
                background: 'rgba(5, 6, 12, 0.55)',
                color: '#fff',
                fontSize: '15px',
              }}
            />
          </div>
        </div>
      </div>

      <div className="field" style={{ marginTop: '16px' }}>
        <label htmlFor="question" style={{ fontSize: '14px', color: 'var(--muted)', marginBottom: '6px' }}>
          Your Question or Area of Focus (optional)
        </label>
        <textarea
          id="question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="What would you like to explore in your reading?..."
          rows={3}
          style={{
            padding: '13px 16px',
            borderRadius: '14px',
            border: '1px solid var(--line2)',
            background: 'rgba(5, 6, 12, 0.55)',
            color: '#fff',
            fontSize: '15px',
            resize: 'vertical',
          }}
        />
      </div>

      <div className="check" style={{ marginTop: '16px' }}>
        <input
          type="checkbox"
          id="consent"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
        />
        <label htmlFor="consent" style={{ margin: 0, fontSize: '13px', color: 'var(--muted)' }}>
          I agree to the Privacy Policy, Booking Terms, and confirm I am 18+ years old.
        </label>
      </div>

      <button
        type="submit"
        className="btn btn-gold"
        style={{ width: '100%', marginTop: '24px' }}
        disabled={submitting || price <= 0}
      >
        {price > 0 ? `Book for ₹${price.toLocaleString('en-IN')}` : 'Select reading and duration to book'}
      </button>
    </form>
  );
}