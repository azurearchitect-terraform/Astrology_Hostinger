'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';

type SubmissionState = 'idle' | 'submitting' | 'success' | 'error';

export function ConsultationForm() {
  const [state, setState] = useState<SubmissionState>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    setState('submitting');
    setMessage('');

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: String(formData.get('name') || '').trim(),
          phone: String(formData.get('phone') || '').trim(),
          email: String(formData.get('email') || '').trim(),
          problem: String(formData.get('question') || '').trim(),
          section: String(formData.get('section') || 'general'),
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.error || `Submission failed with status ${response.status}.`
        );
      }

      form.reset();
      setState('success');
      setMessage(
        'Your question has been submitted. Tattva Sangam will contact you using the details provided.'
      );
    } catch (error) {
      setState('error');
      setMessage(
        error instanceof Error
          ? error.message
          : 'Your question could not be submitted. Please try again.'
      );
    }
  }

  return (
    <form
      toolname="submit-spiritual-guidance-question"
      tooldescription="Submits a question to Tattva Sangam for personal spiritual guidance."
      onSubmit={handleSubmit}
      className="consultation-form"
      aria-describedby="consultation-form-status"
    >
      <div className="consultation-grid">
        <div>
          <label htmlFor="consultation-name">Your name</label>
          <input
            id="consultation-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={1}
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor="consultation-phone">Mobile number</label>
          <input
            id="consultation-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            minLength={6}
            placeholder="Mobile number"
          />
        </div>
      </div>

      <div>
        <label htmlFor="consultation-email">Email address</label>
        <input
          id="consultation-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="Email address"
        />
      </div>

      <div>
        <label htmlFor="consultation-section">Guidance category</label>
        <select
          id="consultation-section"
          name="section"
          defaultValue="general"
        >
          <option value="general">General guidance</option>
          <option value="astrology">Astrology</option>
          <option value="tarot">Tarot</option>
          <option value="vastu">Vastu</option>
          <option value="tantra">Tantra</option>
          <option value="hoodoo">Hoodoo</option>
          <option value="demonology">Demonology</option>
        </select>
      </div>

      <div>
        <label htmlFor="consultation-question">
          What would you like to ask?
        </label>
        <textarea
          id="consultation-question"
          name="question"
          rows={4}
          required
          minLength={10}
          maxLength={3000}
          placeholder="What would you like to ask?"
        />
      </div>

      <button
        type="submit"
        className="btn btn-gold"
        disabled={state === 'submitting'}
      >
        {state === 'submitting' ? 'Submitting…' : 'Ask your question'}
      </button>

      <p
        id="consultation-form-status"
        role="status"
        aria-live="polite"
      >
        {message}
      </p>

      <p className="consultation-consent">
        By submitting, you agree to the{' '}
        <Link href="/terms">Terms</Link> and{' '}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </form>
  );
}