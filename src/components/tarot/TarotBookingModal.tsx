'use client';

import { useState, useEffect, useRef } from 'react';
import { useApp } from '@/lib/AppContext';
import { formatPrice, DURATIONS, AVAILABLE_SLOTS, PRICES, CONSULTATION_FORMATS } from '@/data/tarot';
import { getIcon, majorArcanaIcons } from './TarotIcons';

interface TarotBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialReadingType?: string | null; // Pre-select a reading type
  onBookingComplete?: () => void;
}

export function TarotBookingModal({ isOpen, onClose, initialReadingType, onBookingComplete }: TarotBookingModalProps) {
  const [step, setStep] = useState<'select' | 'book' | 'payment' | 'success'>('select');
  const [selectedReading, setSelectedReading] = useState<string | null>(null);
  const [selectedDuration, setSelectedDuration] = useState<number | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card'>('upi');
  const [format, setFormat] = useState<'online' | 'phone' | 'in-person'>('online');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    slot: '',
    question: '',
  });
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const { bookSession } = useApp();
  const modalRef = useRef<HTMLDivElement>(null);

  // Reading types from tarot data
  const readingTypes = [
    { id: 'love', title: 'Love & Relationships', description: 'Explore emotional patterns, relationship dynamics, and possible paths forward.', durations: [15, 30, 60], prices: { 15: 999, 30: 1799, 60: 2999 }, icon: 'heart' },
    { id: 'career', title: 'Career & Purpose', description: 'Gain perspective on professional choices, workplace challenges, and personal direction.', durations: [15, 30, 60], prices: { 15: 999, 30: 1799, 60: 2999 }, icon: 'briefcase' },
    { id: 'growth', title: 'Personal Growth', description: 'Identify recurring patterns, inner blocks, and opportunities for development.', durations: [15, 30, 60], prices: { 15: 799, 30: 1399, 60: 2299 }, icon: 'growth' },
    { id: 'decision', title: 'Decision Guidance', description: 'Compare choices and understand the influences surrounding an important decision.', durations: [15, 30, 60], prices: { 15: 799, 30: 1399, 60: 2299 }, icon: 'decision' },
    { id: 'yearAhead', title: 'Year-Ahead Reading', description: 'Explore major themes, lessons, and opportunities across the coming twelve months.', durations: [30, 60], prices: { 30: 1799, 60: 2999 }, icon: 'calendar' },
    { id: 'general', title: 'General Energy Reading', description: 'Receive an open reading focused on the issues and energies most relevant now.', durations: [15, 30, 60], prices: { 15: 599, 30: 999, 60: 1499 }, icon: 'sparkles' },
  ];

  // Icons for reading types
  const readingIcons: Record<string, string> = {
    heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 21V16a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v5"/><path d="M7 7V4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3"/></svg>`,
    growth: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22c0-5 4-8 8-8s8 3 8 8"/><path d="M4 18c0-4 3-6 6-6s6 2 6 6"/><line x1="12" y1="2" x2="12" y2="22"/><line x1="4" y1="18" x2="20" y2="18"/></svg>`,
    decision: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6-6 6 6"/><path d="M12 3v18"/><path d="M3 12h18"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="12 2 15 8.5 22 9.29 17 14.14 18.18 21.57 12 18.84 5.82 21.57 7 14.14 2 9.29 9 8.5 12 2"/></svg>`,
  };

  // Type for reading prices
  type ReadingPrices = Record<number, number>;

  const getPrice = (readingId: string | null, duration: number | null): string => {
    if (!readingId || !duration) return '';
    const reading = readingTypes.find(r => r.id === readingId);
    if (!reading) return '';
    const prices = reading.prices as ReadingPrices;
    return formatPrice(prices[duration] || 0);
  };

  const price = getPrice(selectedReading, selectedDuration);

  // Reset modal state when closed or when initialReadingType changes
  useEffect(() => {
    if (!isOpen) {
      resetModal();
    } else if (initialReadingType && step === 'select') {
      // Auto-select reading type if provided
      const reading = readingTypes.find(r => r.id === initialReadingType);
      if (reading) {
        handleReadingSelect(reading);
      }
    }
  }, [isOpen, initialReadingType]);

  // Close on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Close on backdrop click
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleReadingSelect = (rt: typeof readingTypes[0]) => {
    setSelectedReading(rt.id);
    setSelectedDuration(rt.durations[0]);
    setStep('book');
  };

  const goBack = () => {
    if (step === 'book') setStep('select');
    else if (step === 'payment') setStep('book');
    else if (step === 'success') onClose();
  };

  const handleBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!selectedReading) { setError('Select a reading type'); return; }
    if (!selectedDuration) { setError('Select a duration'); return; }
    if (!formData.name || !formData.email || !formData.phone) { setError('Fill in name, email, and phone'); return; }
    if (!formData.date || formData.date < new Date().toISOString().split('T')[0]) { setError('Select a valid date'); return; }
    if (!formData.slot) { setError('Select a time slot'); return; }

    setStep('payment');
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!selectedReading || !selectedDuration) {
      setError('Select a reading type and duration');
      return;
    }

    const reading = readingTypes.find(r => r.id === selectedReading);
    if (!reading) return;

    setIsProcessing(true);

    try {
      const prices = reading.prices as ReadingPrices;
      bookSession({
        service: 'Tarot',
        readingType: selectedReading,
        dur: selectedDuration,
        date: formData.date,
        slot: formData.slot,
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        question: formData.question,
        paymentMethod: paymentMethod === 'upi' ? 'UPI' : 'Card',
        paymentStatus: 'paid (demo)',
        amount: prices[selectedDuration] || 0,
      });
      setIsProcessing(false);
      setStep('success');
      onBookingComplete?.();
    } catch {
      setIsProcessing(false);
      setError('Unable to complete booking. Please try again.');
    }
  };

  const resetModal = () => {
    setStep('select');
    setSelectedReading(initialReadingType || null);
    setSelectedDuration(null);
    setPaymentMethod('upi');
    setFormat('online');
    setFormData({ name: '', email: '', phone: '', date: '', slot: '', question: '' });
    setError('');
    setIsProcessing(false);
  };

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={handleBackdropClick}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        overflowY: 'auto',
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={modalRef}
        className="modal-content glass"
        style={{
          width: '100%',
          maxWidth: '560px',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: '24px',
          border: '1px solid rgba(217, 183, 92, 0.3)',
          background: 'linear-gradient(150deg, rgba(5, 6, 12, 0.95), rgba(26, 63, 207, 0.15) 60%)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          boxShadow: '0 32px 64px rgba(0, 0, 0, 0.5)',
          animation: 'modalSlideIn 0.3s ease-out',
        }}
      >
        <style jsx>{`
          @keyframes modalSlideIn {
            from { opacity: 0; transform: translateY(20px) scale(0.98); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }
        `}</style>

        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '24px 24px 16px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}>
          <h2 id="modal-title" style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: '28px',
            fontWeight: 400,
            color: '#fff',
            margin: 0,
          }}>
            {step === 'select' ? 'Choose Your Reading' :
             step === 'book' ? 'Book Your Session' :
             step === 'payment' ? 'Secure Payment' :
             'Booking Confirmed!'}
          </h2>
          <button
            onClick={onClose}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#c4cbd5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '20px',
              transition: 'all 0.2s ease',
            }}
            onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#fff'; }}
            onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = '#c4cbd5'; }}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Progress indicator */}
        {step !== 'success' && (
          <div style={{
            display: 'flex',
            padding: '16px 24px 8px',
            gap: '8px',
          }}>
            {['select', 'book', 'payment'].map((s, i) => (
              <div key={s} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                flex: 1,
              }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  border: `2px solid ${['select', 'book', 'payment'].indexOf(step) >= i ? '#d9b75c' : 'rgba(255,255,255,0.2)'}`,
                  background: ['select', 'book', 'payment'].indexOf(step) >= i ? '#d9b75c' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#05060c',
                  fontWeight: 600,
                  fontSize: '12px',
                  flexShrink: 0,
                }}>
                  {i + 1}
                </div>
                <span style={{
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: ['select', 'book', 'payment'].indexOf(step) >= i ? '#d9b75c' : '#666',
                  fontWeight: 500,
                  whiteSpace: 'nowrap',
                }}>
                  {s === 'select' ? 'Reading' : s === 'book' ? 'Details' : 'Payment'}
                </span>
                {i < 2 && <div style={{ flex: 1, height: '2px', background: ['select', 'book'].indexOf(step) > i ? '#d9b75c' : 'rgba(255,255,255,0.1)' }} />}
              </div>
            ))}
          </div>
        )}

        {/* Step Content */}
        <div style={{ padding: '0 24px 24px' }}>

          {/* STEP 1: Select Reading */}
          {step === 'select' && (
            <div>
              <p style={{ fontSize: '14px', color: '#9aa3bd', marginBottom: '24px', textAlign: 'center' }}>
                Each reading is enhanced with astrological timing for optimal insight.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                {readingTypes.map((rt) => (
                  <button
                    key={rt.id}
                    onClick={() => handleReadingSelect(rt)}
                    style={{
                      padding: '20px',
                      borderRadius: '16px',
                      border: '1px solid var(--line)',
                      background: 'rgba(255,255,255,0.02)',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                    }}
                    onMouseOver={(e) => { e.currentTarget.style.borderColor = 'rgba(217, 183, 92, 0.5)'; e.currentTarget.style.background = 'rgba(217, 183, 92, 0.08)'; }}
                    onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--line)'; e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(217, 183, 92, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d9b75c', flexShrink: 0 }}>
                        <div dangerouslySetInnerHTML={{ __html: readingIcons[rt.icon] }} style={{ width: 22, height: 22 }} />
                      </div>
                      <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '16px', margin: 0, fontWeight: 500, color: '#fff' }}>{rt.title}</h3>
                    </div>
                    <p style={{ fontSize: '12px', color: '#9aa3bd', lineHeight: 1.5, margin: 0 }}>{rt.description}</p>
                    <div style={{ fontSize: '13px', color: '#d9b75c', fontWeight: 600, marginTop: 'auto' }}>
                      {getPrice(rt.id, rt.durations[0])} • {rt.durations[0]} min
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Booking Form */}
          {step === 'book' && selectedReading && (
            <form onSubmit={handleBookSubmit}>
              {error && (
                <div style={{ padding: '12px 16px', borderRadius: '12px', background: 'rgba(255, 143, 163, 0.15)', color: '#ff8fa3', marginBottom: '20px', fontSize: '13px' }}>
                  {error}
                </div>
              )}

              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', padding: '12px 16px', background: 'rgba(217, 183, 92, 0.1)', border: '1px solid rgba(217, 183, 92, 0.2)', borderRadius: '12px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: 'rgba(217, 183, 92, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d9b75c', flexShrink: 0 }}>
                    <div dangerouslySetInnerHTML={{ __html: readingIcons[readingTypes.find(r => r.id === selectedReading)?.icon || 'sparkles'] }} style={{ width: 18, height: 18 }} />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', margin: '0 0 4px', color: '#fff' }}>
                      {readingTypes.find(r => r.id === selectedReading)?.title}
                    </h3>
                    <div style={{ fontSize: '13px', color: '#d9b75c', fontWeight: 600 }}>
                      {selectedDuration} min • {price}
                    </div>
                  </div>
                </div>

                {/* Duration selector */}
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#9aa3bd', marginBottom: '12px' }}>Session Duration</label>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    {readingTypes.find(r => r.id === selectedReading)?.durations.map((d) => (
                      <label key={d} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', flex: 1, cursor: 'pointer', padding: '16px 12px', borderRadius: '14px', border: selectedDuration === d ? '2px solid #d9b75c' : '1px solid var(--line2)', background: selectedDuration === d ? 'rgba(217, 183, 92, 0.15)' : 'rgba(255,255,255,0.02)', transition: 'all 0.2s ease' }}>
                        <input
                          type="radio"
                          name="duration"
                          checked={selectedDuration === d}
                          onChange={() => setSelectedDuration(d)}
                          style={{ display: 'none' }}
                        />
                        <div style={{ fontSize: '18px', fontFamily: 'Cormorant Garamond, serif', color: selectedDuration === d ? '#d9b75c' : '#fff', fontWeight: selectedDuration === d ? 600 : 400 }}>{d} min</div>
                        <div style={{ fontSize: '12px', color: '#9aa3bd' }}>{getPrice(selectedReading, d)}</div>
                      </label>
                    ))}
                  </div>
                  <p style={{ fontSize: '12px', color: '#9aa3bd', marginTop: '10px', textAlign: 'center' }}>
                    {selectedDuration === 15 ? 'One focused question' : selectedDuration === 30 ? 'Most popular — deep dive' : 'In-depth exploration'}
                  </p>
                </div>

                {/* Consultation format */}
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#9aa3bd', marginBottom: '12px' }}>Consultation Format</label>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    {CONSULTATION_FORMATS.map((f) => (
                      <label key={f.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, cursor: 'pointer', padding: '14px 16px', borderRadius: '14px', border: format === f.id ? '2px solid #d9b75c' : '1px solid var(--line2)', background: format === f.id ? 'rgba(217, 183, 92, 0.15)' : 'rgba(255,255,255,0.02)', transition: 'all 0.2s ease' }}>
                        <input type="radio" name="format" value={f.id} checked={format === f.id} onChange={() => setFormat(f.id as any)} style={{ display: 'none' }} />
                        <span style={{ color: '#fff', fontWeight: 500 }}>{f.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Personal Details */}
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#9aa3bd', marginBottom: '12px' }}>Your Details</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                    <div>
                      <label htmlFor="name" style={{ display: 'block', fontSize: '12px', color: '#9aa3bd', marginBottom: '8px' }}>Full Name *</label>
                      <input type="text" id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,0.5)', color: '#fff', fontSize: '14px', fontFamily: 'Manrope, sans-serif', outline: 'none' }} placeholder="Your full name" />
                    </div>
                    <div>
                      <label htmlFor="email" style={{ display: 'block', fontSize: '12px', color: '#9aa3bd', marginBottom: '8px' }}>Email Address *</label>
                      <input type="email" id="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,0.5)', color: '#fff', fontSize: '14px', fontFamily: 'Manrope, sans-serif', outline: 'none' }} placeholder="you@email.com" />
                    </div>
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    <label htmlFor="phone" style={{ display: 'block', fontSize: '12px', color: '#9aa3bd', marginBottom: '8px' }}>Phone Number *</label>
                    <input type="tel" id="phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,0.5)', color: '#fff', fontSize: '14px', fontFamily: 'Manrope, sans-serif', outline: 'none' }} placeholder="10-digit mobile number" maxLength={15} />
                  </div>
                  <div>
                    <label htmlFor="question" style={{ display: 'block', fontSize: '12px', color: '#9aa3bd', marginBottom: '8px' }}>Question / Focus Area (optional)</label>
                    <textarea id="question" value={formData.question} onChange={(e) => setFormData({ ...formData, question: e.target.value })} rows={3} style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,0.5)', color: '#fff', fontSize: '14px', fontFamily: 'Manrope, sans-serif', outline: 'none', resize: 'vertical' }} placeholder="What would you like guidance on?" />
                  </div>
                </div>

                {/* Date & Time */}
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#9aa3bd', marginBottom: '12px' }}>Date & Time</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label htmlFor="date" style={{ display: 'block', fontSize: '12px', color: '#9aa3bd', marginBottom: '8px' }}>Date *</label>
                      <input type="date" id="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} min={new Date().toISOString().split('T')[0]} required style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,0.5)', color: '#fff', fontSize: '14px', fontFamily: 'Manrope, sans-serif', outline: 'none' }} />
                    </div>
                    <div>
                      <label htmlFor="slot" style={{ display: 'block', fontSize: '12px', color: '#9aa3bd', marginBottom: '8px' }}>Time Slot *</label>
                      <select id="slot" value={formData.slot} onChange={(e) => setFormData({ ...formData, slot: e.target.value })} required style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,0.5)', color: '#fff', fontSize: '14px', fontFamily: 'Manrope, sans-serif', outline: 'none' }}>
                        <option value="">Select slot</option>
                        {AVAILABLE_SLOTS.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                <button type="submit" className="btn btn-gold" style={{ width: '100%', padding: '16px', fontSize: '15px', marginTop: '8px' }}>
                  Continue to Payment
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Payment */}
          {step === 'payment' && selectedReading && (
            <form onSubmit={handlePayment}>
              {error && (
                <div style={{ padding: '12px 16px', borderRadius: '12px', background: 'rgba(255, 143, 163, 0.15)', color: '#ff8fa3', marginBottom: '20px', fontSize: '13px' }}>
                  {error}
                </div>
              )}

              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'rgba(217, 183, 92, 0.1)', border: '1px solid rgba(217, 183, 92, 0.2)', borderRadius: '12px', marginBottom: '20px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '10px', background: 'rgba(217, 183, 92, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d9b75c', flexShrink: 0 }}>
                    <div dangerouslySetInnerHTML={{ __html: readingIcons[readingTypes.find(r => r.id === selectedReading)?.icon || 'sparkles'] }} style={{ width: 18, height: 18 }} />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', margin: '0 0 4px', color: '#fff' }}>
                      {readingTypes.find(r => r.id === selectedReading)?.title}
                    </h3>
                    <div style={{ fontSize: '13px', color: '#d9b75c', fontWeight: 600 }}>
                      {selectedDuration} min • {format} • {price}
                    </div>
                  </div>
                </div>

                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', marginBottom: '16px', color: '#fff' }}>Choose Payment Method</h3>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, cursor: 'pointer', padding: '16px', borderRadius: '14px', border: paymentMethod === 'upi' ? '2px solid #d9b75c' : '1px solid var(--line2)', background: paymentMethod === 'upi' ? 'rgba(217, 183, 92, 0.15)' : 'rgba(255,255,255,0.02)', transition: 'all 0.2s ease' }}>
                    <input type="radio" name="paymentMethod" value="upi" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} style={{ appearance: 'none', width: '18px', height: '18px', borderRadius: '50%', border: '2px solid var(--line2)', background: paymentMethod === 'upi' ? '#d9b75c' : 'transparent', boxShadow: paymentMethod === 'upi' ? '0 0 0 4px rgba(217, 183, 92, 0.3)' : 'none' }} />
                    <span style={{ color: '#fff', fontWeight: 500 }}>UPI (Paytm, PhonePe, Google Pay)</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, cursor: 'pointer', padding: '16px', borderRadius: '14px', border: paymentMethod === 'card' ? '2px solid #d9b75c' : '1px solid var(--line2)', background: paymentMethod === 'card' ? 'rgba(217, 183, 92, 0.15)' : 'rgba(255,255,255,0.02)', transition: 'all 0.2s ease' }}>
                    <input type="radio" name="paymentMethod" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} style={{ appearance: 'none', width: '18px', height: '18px', borderRadius: '50%', border: '2px solid var(--line2)', background: paymentMethod === 'card' ? '#d9b75c' : 'transparent', boxShadow: paymentMethod === 'card' ? '0 0 0 4px rgba(217, 183, 92, 0.3)' : 'none' }} />
                    <span style={{ color: '#fff', fontWeight: 500 }}>Credit / Debit Card</span>
                  </label>
                </div>

                {paymentMethod === 'card' && (
                  <div style={{ marginBottom: '24px', animation: 'fadeIn 0.2s ease' }}>
                    <div style={{ marginBottom: '16px' }}>
                      <label style={{ display: 'block', fontSize: '12px', color: '#9aa3bd', marginBottom: '8px' }}>Card Number</label>
                      <input type="text" placeholder="**** **** **** 1234" style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,0.5)', color: '#fff', fontSize: '14px', fontFamily: 'Manrope, sans-serif', outline: 'none' }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', color: '#9aa3bd', marginBottom: '8px' }}>Expiry</label>
                        <input type="text" placeholder="MM/YY" style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,0.5)', color: '#fff', fontSize: '14px', fontFamily: 'Manrope, sans-serif', outline: 'none' }} />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', color: '#9aa3bd', marginBottom: '8px' }}>CVV</label>
                        <input type="text" placeholder="123" style={{ width: '100%', padding: '14px 16px', borderRadius: '12px', border: '1px solid var(--line2)', background: 'rgba(5,6,12,0.5)', color: '#fff', fontSize: '14px', fontFamily: 'Manrope, sans-serif', outline: 'none' }} />
                      </div>
                    </div>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'rgba(217, 183, 92, 0.08)', border: '1px solid rgba(217, 183, 92, 0.2)', borderRadius: '14px', marginBottom: '24px' }}>
                  <span style={{ fontSize: '14px', color: '#9aa3bd' }}>Amount</span>
                  <span style={{ fontSize: '22px', fontWeight: 600, color: '#fff' }}>{price}</span>
                </div>

                <button type="submit" className="btn btn-gold" style={{ width: '100%', padding: '16px', fontSize: '15px' }} disabled={isProcessing}>
                  {isProcessing ? 'Processing...' : `Pay ${price} & Confirm`}
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: Success */}
          {step === 'success' && (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <div style={{ width: '72px', height: '72px', borderRadius: '50%', background: 'rgba(127, 224, 176, 0.15)', border: '1px solid rgba(127, 224, 176, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: '32px', color: '#7fe0b0' }}>✓</div>
              <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '32px', marginBottom: '12px', color: '#fff' }}>Booking Confirmed!</h2>
              <p style={{ fontSize: '15px', color: '#9aa3bd', maxWidth: '400px', margin: '0 auto 24px', lineHeight: 1.7 }}>
                Your Tarot reading has been booked. We'll contact you at <strong style={{ color: '#fff' }}>{formData.email}</strong> to confirm the session details.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px', textAlign: 'left' }}>
                <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(217, 183, 92, 0.08)', border: '1px solid rgba(217, 183, 92, 0.2)' }}>
                  <span style={{ fontSize: '12px', color: '#9aa3bd', display: 'block', marginBottom: '4px' }}>Service</span>
                  <span style={{ fontWeight: 500, color: '#fff' }}>{readingTypes.find(r => r.id === selectedReading)?.title}</span>
                </div>
                <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(217, 183, 92, 0.08)', border: '1px solid rgba(217, 183, 92, 0.2)' }}>
                  <span style={{ fontSize: '12px', color: '#9aa3bd', display: 'block', marginBottom: '4px' }}>Amount</span>
                  <span style={{ fontWeight: 600, color: '#d9b75c' }}>{price}</span>
                </div>
                <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(217, 183, 92, 0.08)', border: '1px solid rgba(217, 183, 92, 0.2)' }}>
                  <span style={{ fontSize: '12px', color: '#9aa3bd', display: 'block', marginBottom: '4px' }}>Date</span>
                  <span style={{ fontWeight: 500, color: '#fff' }}>{formData.date}</span>
                </div>
                <div style={{ padding: '16px', borderRadius: '12px', background: 'rgba(217, 183, 92, 0.08)', border: '1px solid rgba(217, 183, 92, 0.2)' }}>
                  <span style={{ fontSize: '12px', color: '#9aa3bd', display: 'block', marginBottom: '4px' }}>Time</span>
                  <span style={{ fontWeight: 500, color: '#fff' }}>{formData.slot}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                <button className="btn btn-line" onClick={onClose} style={{ padding: '14px 28px', fontSize: '14px' }}>
                  Done
                </button>
                <button className="btn btn-gold" onClick={() => { resetModal(); setStep('select'); }} style={{ padding: '14px 28px', fontSize: '14px' }}>
                  Book Another Reading
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}