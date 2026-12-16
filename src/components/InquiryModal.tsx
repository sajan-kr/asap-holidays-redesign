import { useEffect, useState } from 'react';
import { DESTINATIONS } from '../data/travelData';
import { BrandWordmark } from './Header';
import { saveTripRecord } from '../utils/tripsStorage';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultDestination?: string;
  defaultTitle?: string;
}

function getNext12Months(): string[] {
  const out: string[] = [];
  const now = new Date();
  for (let i = 0; i < 12; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
    out.push(d.toLocaleString('en-IN', { month: 'long', year: 'numeric' }));
  }
  return out;
}

export function InquiryModal({
  isOpen,
  onClose,
  defaultDestination = 'Bali',
  defaultTitle = 'Get your free travel quote',
}: InquiryModalProps) {
  const [destination, setDestination] = useState(defaultDestination);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [month, setMonth] = useState('');
  const [whatsappUpdates, setWhatsappUpdates] = useState(true);
  const [reserveToken, setReserveToken] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const months = getNext12Months();

  useEffect(() => {
    setDestination(defaultDestination || 'Bali');
    setError('');
    setReferenceId(null);
  }, [defaultDestination, defaultTitle, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8 || digits.length > 15) {
      setError('Please enter a valid 10-digit mobile or WhatsApp number.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: `+91 ${phone.trim()}`,
          email: email.trim(),
          destination: destination || 'Custom Holiday',
          type: reserveToken ? 'reserve-token' : 'free-travel-advice',
          details: {
            month: month || 'Flexible',
            whatsappUpdates,
            reserveToken,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not submit inquiry. Please verify your contact info.');
      } else {
        setReferenceId(data.referenceId);
        saveTripRecord({
          referenceId: data.referenceId,
          destination: destination || 'Custom Holiday',
          type: reserveToken ? 'Reserve Now, Pay Later' : 'Free Travel Advice',
          submittedAt: data.submittedAt || new Date().toISOString(),
          name: name.trim(),
          phone: `+91 ${phone.trim()}`,
          email: email.trim(),
          month: month || 'Flexible',
          reserveToken,
        });
      }
    } catch {
      setError('Network error submitting your request. Please call +91-11-40014001 or retry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pqTitle"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[780px] rounded-[24px] overflow-hidden bg-white shadow-[0_40px_90px_-20px_rgba(0,0,0,0.55)] grid grid-cols-1 md:grid-cols-[310px_1fr] relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-3.5 top-3.5 z-20 h-9 w-9 rounded-full bg-[#F5EFE8] hover:bg-[#FF8000] hover:text-white text-[#2B2B2B] grid place-items-center font-bold text-sm cursor-pointer transition-colors"
        >
          ✕
        </button>

        {/* Left Sunburst Dark Art Panel (.pq-art) */}
        <div
          className="relative isolate overflow-hidden text-white px-6 py-8 flex flex-col items-center justify-center text-center gap-3.5"
          style={{
            background: 'radial-gradient(circle at 50% 42%, #4a2c10 0, #2B2B2B 58%, #1b1b1b 100%)',
          }}
        >
          <div
            className="pointer-events-none absolute inset-3 -z-10 border-2 border-dashed border-[#C9A25C]/60 rounded-2xl"
          />
          <svg className="w-16 h-10" viewBox="0 0 64 40" fill="none" aria-hidden="true">
            <path d="M2 36c14-2 26-8 36-20" stroke="#C9A25C" strokeWidth="1.5" strokeDasharray="3 4" />
            <path d="M40 13l20-9-6 18-6-6-8 5z" fill="#FF9A2E" />
          </svg>
          <BrandWordmark />
          <div className="mt-1 font-extrabold uppercase leading-none tracking-tight">
            <span className="block text-2xl text-white">FREE</span>
            <span
              className="block text-[42px] my-1 -rotate-3"
              style={{
                background: 'linear-gradient(180deg, #FFD24A 0%, #FF9A2E 55%, #FF8000 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              TRAVEL
            </span>
            <span className="block text-2xl text-white">ADVICE</span>
          </div>
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-extrabold tracking-[0.1em] uppercase text-[#2B2B2B]"
            style={{ background: 'linear-gradient(135deg, #E9C77E, #C9A25C)' }}
          >
            Up to 15% OFF · Limited Period
          </span>
          <ul className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-xs font-semibold text-[#E9DDCB]">
            <li>✓ 100% Free</li>
            <li>✓ Custom Quote</li>
            <li>✓ 24x7 Support</li>
          </ul>
        </div>

        {/* Right Form Panel */}
        <div className="p-6 sm:p-8 flex flex-col justify-center">
          {referenceId ? (
            <div className="text-center py-6 space-y-3">
              <div className="mx-auto h-12 w-12 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center text-xl font-bold">
                ✓
              </div>
              <h3 id="pqTitle" className="font-display font-bold text-2xl text-[#2B2B2B]">
                Thanks, {name.split(' ')[0]}!
              </h3>
              <p className="text-sm text-[#6B6F78]">
                Reference ID: <strong className="text-[#21242C] tabular-nums">{referenceId}</strong>. A senior ASAP
                Holidays specialist will call you shortly on <strong>+91 {phone}</strong>.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-2.5">
                <a
                  href={`https://wa.me/919205129996?text=${encodeURIComponent(
                    `Hi ASAP Holidays, I just requested a callback (Ref: ${referenceId}) for ${destination} in ${month || 'Flexible dates'}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-extrabold text-white"
                >
                  Send details on WhatsApp →
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-[#E9E6E2] px-5 py-2.5 text-xs font-bold text-[#2B2B2B] cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <div>
                <h3 id="pqTitle" className="font-display font-bold text-[26px] leading-tight text-[#2B2B2B]">
                  {defaultTitle}
                </h3>
                <p className="text-xs text-[#6B6F78] mt-1">
                  Tell us where you're dreaming of going. Zero spam, 100% obligation-free quote.
                </p>
              </div>

              {error && (
                <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-xs font-semibold text-red-700">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#6B6F78] mb-1">
                    Destination
                  </label>
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full rounded-xl border border-[#E9E6E2] px-3 py-2.5 text-sm bg-white text-[#21242C] outline-none focus:border-[#FF8000]"
                  >
                    {DESTINATIONS.map((d) => (
                      <option key={d.slug} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                    <option value="Custom Holiday">Other / Custom Destination</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#6B6F78] mb-1">
                    Travel Month
                  </label>
                  <select
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="w-full rounded-xl border border-[#E9E6E2] px-3 py-2.5 text-sm bg-white text-[#21242C] outline-none focus:border-[#FF8000]"
                  >
                    <option value="">Month of travel</option>
                    {months.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#6B6F78] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm text-[#21242C] outline-none focus:border-[#FF8000]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#6B6F78] mb-1">
                    Mobile / WhatsApp *
                  </label>
                  <div className="flex items-center rounded-xl border border-[#E9E6E2] overflow-hidden focus-within:border-[#FF8000]">
                    <span className="px-2.5 py-2.5 bg-[#FFF8F0] text-xs font-extrabold text-[#2B2B2B] border-r border-[#E9E6E2]">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98765 43210"
                      className="w-full px-3 py-2.5 text-sm text-[#21242C] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#6B6F78] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm text-[#21242C] outline-none focus:border-[#FF8000]"
                  />
                </div>
              </div>

              <div className="space-y-1.5 pt-1 text-xs text-[#2B2B2B]">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={whatsappUpdates}
                    onChange={(e) => setWhatsappUpdates(e.target.checked)}
                    className="accent-[#FF8000] h-4 w-4"
                  />
                  <span>
                    Send itinerary &amp; pricing updates on <b>WhatsApp</b>
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={reserveToken}
                    onChange={(e) => setReserveToken(e.target.checked)}
                    className="accent-[#FF8000] h-4 w-4"
                  />
                  <span>
                    Interested in <b>Reserve Now, Pay Later</b> (lock quote with ₹5,000 token)
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full h-12 rounded-xl bg-gradient-to-r from-[#FF9A2E] via-[#FF8000] to-[#E46F00] text-white font-extrabold text-[15px] shadow-[0_14px_26px_-12px_rgba(255,128,0,0.8)] hover:brightness-105 transition cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'Sending request...' : 'Request callback →'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
