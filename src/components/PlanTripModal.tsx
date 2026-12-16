import { useEffect, useMemo, useState } from 'react';
import { DESTINATIONS, IMG_BALI, formatINR } from '../data/travelData';
import { DestinationVisual } from './DestinationVisual';
import { saveTripRecord } from '../utils/tripsStorage';

export interface PlanWizardPreset {
  destination?: string;
  month?: string;
  adults?: number;
  children?: number;
  occasion?: string;
  hotelTier?: string;
  packageTitle?: string;
}

interface PlanTripWizardProps {
  preset?: PlanWizardPreset;
  onClose?: () => void;
  isModal?: boolean;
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

export function PlanTripWizard({ preset, onClose, isModal = false }: PlanTripWizardProps) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [destination, setDestination] = useState(preset?.destination || '');
  const [destSearch, setDestSearch] = useState('');
  const [tripKind, setTripKind] = useState(preset?.occasion || 'Customised Package');
  const [month, setMonth] = useState(preset?.month || 'Flexible');
  const [nights, setNights] = useState('5–6 Nights');
  const [adults, setAdults] = useState(preset?.adults ?? 2);
  const [children, setChildren] = useState(preset?.children ?? 0);
  const [budget, setBudget] = useState('₹50K – ₹1L');
  const [hotelTier, setHotelTier] = useState(preset?.hotelTier || '4 Star');
  const [departureCity, setDepartureCity] = useState('New Delhi');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [whatsappOptIn, setWhatsappOptIn] = useState(true);
  const [notes, setNotes] = useState(
    preset?.packageTitle ? `Customising itinerary: ${preset.packageTitle}` : ''
  );

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  useEffect(() => {
    if (preset?.destination) setDestination(preset.destination);
    if (preset?.month) setMonth(preset.month);
    if (preset?.adults) setAdults(preset.adults);
    if (typeof preset?.children === 'number') setChildren(preset.children);
    if (preset?.occasion) setTripKind(preset.occasion);
    if (preset?.hotelTier) setHotelTier(preset.hotelTier);
    if (preset?.packageTitle) setNotes(`Customising itinerary: ${preset.packageTitle}`);
  }, [preset]);

  const months = useMemo(() => getNext12Months(), []);
  const matchedDest = useMemo(
    () => DESTINATIONS.find((d) => d.name.toLowerCase() === destination.toLowerCase()),
    [destination]
  );

  const filteredDests = useMemo(() => {
    const q = destSearch.trim().toLowerCase();
    if (!q) return DESTINATIONS;
    return DESTINATIONS.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q)
    );
  }, [destSearch]);

  const pct = Math.round((step / 6) * 100);

  const goNext = () => {
    setError('');
    if (step === 1 && name.trim().length < 2) {
      setError('Please enter your first or full name.');
      return;
    }
    if (step === 2 && !destination.trim()) {
      setError('Please pick a destination or choose "Suggest a destination".');
      return;
    }
    setStep((s) => Math.min(6, s + 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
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
          name: name.trim() || 'Guest Traveller',
          phone: `+91 ${phone.trim()}`,
          email: email.trim(),
          destination: destination || 'Suggest Destination',
          type: 'plan-your-own-trip-wizard',
          details: {
            tripKind,
            month,
            nights,
            adults,
            children,
            budget,
            hotelTier,
            departureCity,
            whatsappOptIn,
            notes,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to submit request. Please check your phone number.');
      } else {
        setReferenceId(data.referenceId);
        saveTripRecord({
          referenceId: data.referenceId,
          destination: destination || 'Custom Holiday',
          type: 'Plan with Experts (6-Step Brief)',
          submittedAt: data.submittedAt || new Date().toISOString(),
          name: name.trim(),
          phone: `+91 ${phone.trim()}`,
          email: email.trim(),
          month,
          duration: nights,
          travellers: `${adults} Adults${children ? `, ${children} Children` : ''}`,
          budget,
          hotelTier,
          notes,
        });
      }
    } catch {
      setError('Network error reaching our server. Please call +91-11-40014001 or retry.');
    } finally {
      setSubmitting(false);
    }
  };

  const stepPrompts = [
    'Welcome! Tell us your name to personalize your trip brief.',
    'Where are you dreaming of travelling next?',
    'Choose whether you want a curated itinerary or bespoke custom trip.',
    'Share when you plan to travel and how many nights you have.',
    'Help us match hotel tier, traveller count, and comfortable budget.',
    'Almost done! Share where our specialist should send your quote.',
  ];

  return (
    <div
      className={`w-full max-w-[920px] rounded-[24px] overflow-hidden bg-white grid grid-cols-1 md:grid-cols-[330px_1fr] relative ${
        isModal ? 'shadow-[0_40px_90px_-20px_rgba(0,0,0,0.55)]' : 'border border-[#EFE4D7] shadow-xl'
      }`}
    >
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-20 h-9 w-9 rounded-full bg-[#F5EFE8] hover:bg-[#FF8000] hover:text-white text-[#2B2B2B] grid place-items-center text-sm font-bold cursor-pointer"
        >
          ✕
        </button>
      )}

      {/* Left Photo Panel (.pw-lv) */}
      <div className="relative min-h-[220px] md:min-h-[540px] text-white flex flex-col justify-between p-6 overflow-hidden">
        <DestinationVisual
          src={matchedDest?.image || IMG_BALI}
          alt={destination || 'ASAP Holidays curated destination'}
          className="absolute inset-0 w-full h-full object-cover"
          eager
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, rgba(20,15,10,0.55) 0%, rgba(20,15,10,0.28) 45%, rgba(16,12,8,0.88) 100%)',
          }}
        />

        <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-[#FFD2A3]">
            <b>✦</b> ASAP travel expert
          </span>
          <h3 className="mt-3 font-display font-semibold text-2xl leading-snug text-white">
            {stepPrompts[step - 1]}
          </h3>
        </div>

        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
            <span className="rounded-full bg-white/15 px-2.5 py-1">Handpicked stays</span>
            <span className="rounded-full bg-white/15 px-2.5 py-1">24x7 support</span>
            <span className="rounded-full bg-white/15 px-2.5 py-1">Visa assistance</span>
          </div>
          <div>
            <h4 className="font-display font-bold text-xl text-white">Plan Your Own Trip</h4>
            <p className="text-xs text-white/80">Designed around what matters to you</p>
          </div>
          {(destination || month !== 'Flexible' || name) && (
            <div className="rounded-xl bg-black/45 border border-white/15 p-3 text-xs space-y-1 text-white/90">
              {name && <div>Traveller: <b>{name}</b></div>}
              {destination && <div>Destination: <b>{destination}</b></div>}
              <div>When: <b>{month}</b> · <b>{nights}</b></div>
              <div>Group: <b>{adults} Adults{children ? `, ${children} Children` : ''}</b> · <b>{hotelTier}</b></div>
            </div>
          )}
        </div>
      </div>

      {/* Right Wizard Pane (.pw-rt) */}
      <div className="p-6 sm:p-8 flex flex-col justify-between min-h-[480px]">
        <div>
          {/* Progress header */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs font-bold mb-2">
              <span className="rounded-full bg-[#FFF1E3] text-[#E46F00] px-3 py-1">
                {referenceId ? '✓ Request Confirmed' : `Step ${step} of 6`}
              </span>
              <span className="text-[#6B6F78] tabular-nums pr-8">{referenceId ? '100%' : `${pct}%`}</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#F2EBE2] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#FF9A2E] to-[#E46F00] transition-all duration-300"
                style={{ width: `${referenceId ? 100 : pct}%` }}
              />
            </div>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
              {error}
            </div>
          )}

          {referenceId ? (
            <div className="py-6 space-y-4">
              <div className="h-12 w-12 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center text-xl font-bold">
                ✓
              </div>
              <h3 className="font-display font-bold text-3xl text-[#2B2B2B]">
                Your custom trip brief is ready!
              </h3>
              <p className="text-sm text-[#6B6F78] leading-relaxed">
                Reference ID: <strong className="text-[#21242C] tabular-nums">{referenceId}</strong>. Your
                ASAP Holidays specialist will prepare bespoke hotels and flights for{' '}
                <strong>{destination || 'your dream trip'}</strong> and contact you on{' '}
                <strong>+91 {phone}</strong>.
              </p>
              <div className="rounded-2xl bg-[#FFF8F0] border border-[#F2E2D2] p-4 text-xs text-[#2B2B2B] grid grid-cols-2 gap-2">
                <div>Destination: <b>{destination}</b></div>
                <div>Duration: <b>{nights}</b></div>
                <div>Month: <b>{month}</b></div>
                <div>Travellers: <b>{adults} Adults{children ? `, ${children} Kids` : ''}</b></div>
                <div>Hotel Tier: <b>{hotelTier}</b></div>
                <div>Budget: <b>{budget}</b></div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`https://wa.me/919205129996?text=${encodeURIComponent(
                    `Hi ASAP Holidays! Ref ${referenceId}: Please share my custom itinerary for ${destination} (${month}, ${nights}, ${adults} Adults, ${hotelTier}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-extrabold text-white"
                >
                  Chat on WhatsApp →
                </a>
                {onClose && (
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full border border-[#E9E6E2] px-5 py-2.5 text-xs font-bold text-[#2B2B2B] cursor-pointer"
                  >
                    Close
                  </button>
                )}
              </div>
            </div>
          ) : (
            <>
              {/* STEP 1 */}
              {step === 1 && (
                <div className="space-y-4">
                  <h2 className="font-display font-bold text-3xl text-[#2B2B2B]">
                    First, what should we call you?
                  </h2>
                  <p className="text-sm text-[#6B6F78]">
                    Our specialist will prepare your customised quote under your name.
                  </p>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    autoFocus
                    className="w-full rounded-xl border border-[#E9E6E2] px-4 py-3 text-base text-[#21242C] outline-none focus:border-[#FF8000]"
                  />
                  <div>
                    <label className="block text-xs font-bold text-[#6B6F78] mb-1.5">Departure City</label>
                    <div className="flex flex-wrap gap-2">
                      {['New Delhi', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Chennai', 'Ahmedabad'].map((city) => (
                        <button
                          key={city}
                          type="button"
                          onClick={() => setDepartureCity(city)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition-colors cursor-pointer ${
                            departureCity === city
                              ? 'bg-[#FFF1E3] border-[#FF8000] text-[#E46F00]'
                              : 'border-[#E9E6E2] text-[#6B6F78] hover:border-[#FFB066]'
                          }`}
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div className="space-y-4">
                  <h2 className="font-display font-bold text-3xl text-[#2B2B2B]">
                    Where do you want to go?
                  </h2>
                  <input
                    type="text"
                    value={destSearch}
                    onChange={(e) => setDestSearch(e.target.value)}
                    placeholder="Search Bali, Kashmir, Maldives, Europe, Japan..."
                    className="w-full rounded-xl border border-[#E9E6E2] px-4 py-2.5 text-sm outline-none focus:border-[#FF8000]"
                  />
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[250px] overflow-y-auto pr-1">
                    {filteredDests.map((d) => (
                      <button
                        key={d.slug}
                        type="button"
                        onClick={() => setDestination(d.name)}
                        className={`rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                          destination.toLowerCase() === d.name.toLowerCase()
                            ? 'border-[#FF8000] bg-[#FFF1E3] ring-1 ring-[#FF8000]'
                            : 'border-[#E9E6E2] hover:border-[#FFB066]'
                        }`}
                      >
                        <div className="font-bold text-sm text-[#2B2B2B]">{d.name}</div>
                        <div className="text-[11px] text-[#E46F00] font-semibold">from {formatINR(d.startingPrice)}</div>
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setDestination('Suggest a destination')}
                      className={`rounded-xl border p-2.5 text-left transition-all cursor-pointer col-span-2 sm:col-span-3 ${
                        destination === 'Suggest a destination'
                          ? 'border-[#FF8000] bg-[#FFF1E3]'
                          : 'border-dashed border-[#E46F00]/50 bg-[#FFF8F0]'
                      }`}
                    >
                      <div className="font-bold text-sm text-[#E46F00]">✦ Suggest the best destination for my budget</div>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <div className="space-y-4">
                  <h2 className="font-display font-bold text-3xl text-[#2B2B2B]">
                    How should we craft your {destination || 'holiday'}?
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { title: 'Customised Package', desc: 'Flexible itinerary built around your flights & pace' },
                      { title: 'Honeymoon Special', desc: 'Private pool villas, candle-light dinner & couple perks' },
                      { title: 'Family Holiday', desc: 'Comfortable pacing, interconnected rooms & transfers' },
                      { title: 'Friends & Adventure', desc: 'Island hopping, bike expeditions & curated activities' },
                    ].map((opt) => (
                      <button
                        key={opt.title}
                        type="button"
                        onClick={() => setTripKind(opt.title)}
                        className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                          tripKind === opt.title
                            ? 'border-[#FF8000] bg-[#FFF1E3] shadow-xs'
                            : 'border-[#E9E6E2] hover:border-[#FFB066]'
                        }`}
                      >
                        <div className="font-bold text-sm text-[#2B2B2B]">{opt.title}</div>
                        <div className="text-xs text-[#6B6F78] mt-1">{opt.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 4 */}
              {step === 4 && (
                <div className="space-y-4">
                  <h2 className="font-display font-bold text-3xl text-[#2B2B2B]">
                    When &amp; for how many nights?
                  </h2>
                  <div>
                    <label className="block text-xs font-bold text-[#6B6F78] mb-2">Preferred Month</label>
                    <div className="grid grid-cols-3 gap-2">
                      {months.slice(0, 6).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setMonth(m)}
                          className={`rounded-xl border py-2 px-2.5 text-xs font-bold cursor-pointer ${
                            month === m
                              ? 'border-[#FF8000] bg-[#FFF1E3] text-[#E46F00]'
                              : 'border-[#E9E6E2] text-[#2B2B2B]'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setMonth('Flexible')}
                        className={`rounded-xl border py-2 px-2.5 text-xs font-bold col-span-3 cursor-pointer ${
                          month === 'Flexible'
                            ? 'border-[#FF8000] bg-[#FFF1E3] text-[#E46F00]'
                            : 'border-[#E9E6E2] text-[#2B2B2B]'
                        }`}
                      >
                        I'm flexible with travel dates
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#6B6F78] mb-2">Duration</label>
                    <div className="flex flex-wrap gap-2">
                      {['3–4 Nights', '5–6 Nights', '7–9 Nights', '10+ Nights'].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setNights(n)}
                          className={`rounded-full border px-4 py-1.5 text-xs font-bold cursor-pointer ${
                            nights === n
                              ? 'border-[#FF8000] bg-[#FF8000] text-white'
                              : 'border-[#E9E6E2] text-[#2B2B2B]'
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 5 */}
              {step === 5 && (
                <div className="space-y-4">
                  <h2 className="font-display font-bold text-3xl text-[#2B2B2B]">
                    Travellers, Hotel &amp; Budget
                  </h2>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-[#E9E6E2] p-3 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-bold text-[#2B2B2B]">Adults</div>
                        <div className="text-[11px] text-[#6B6F78]">12+ yrs</div>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setAdults((a) => Math.max(1, a - 1))}
                          className="h-7 w-7 rounded-full border border-[#E9E6E2] font-bold"
                        >
                          −
                        </button>
                        <span className="font-bold text-sm tabular-nums">{adults}</span>
                        <button
                          type="button"
                          onClick={() => setAdults((a) => Math.min(20, a + 1))}
                          className="h-7 w-7 rounded-full border border-[#E9E6E2] font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#E9E6E2] p-3 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-bold text-[#2B2B2B]">Children</div>
                        <div className="text-[11px] text-[#6B6F78]">2–11 yrs</div>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setChildren((c) => Math.max(0, c - 1))}
                          className="h-7 w-7 rounded-full border border-[#E9E6E2] font-bold"
                        >
                          −
                        </button>
                        <span className="font-bold text-sm tabular-nums">{children}</span>
                        <button
                          type="button"
                          onClick={() => setChildren((c) => Math.min(10, c + 1))}
                          className="h-7 w-7 rounded-full border border-[#E9E6E2] font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#6B6F78] mb-1.5">Hotel Category</label>
                    <div className="flex flex-wrap gap-2">
                      {['3 Star', '4 Star', '5 Star / Luxury', 'Private Pool Villa'].map((h) => (
                        <button
                          key={h}
                          type="button"
                          onClick={() => setHotelTier(h)}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                            hotelTier === h
                              ? 'border-[#FF8000] bg-[#FFF1E3] text-[#E46F00]'
                              : 'border-[#E9E6E2] text-[#2B2B2B]'
                          }`}
                        >
                          {h}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#6B6F78] mb-1.5">Budget per person</label>
                    <div className="flex flex-wrap gap-2">
                      {['Under ₹25K', '₹25K – ₹50K', '₹50K – ₹1L', '₹1L – ₹2L', '₹2L+'].map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBudget(b)}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                            budget === b
                              ? 'border-[#FF8000] bg-[#FFF1E3] text-[#E46F00]'
                              : 'border-[#E9E6E2] text-[#2B2B2B]'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 6 */}
              {step === 6 && (
                <form id="pxwStep6Form" onSubmit={handleSubmit} className="space-y-3.5">
                  <h2 className="font-display font-bold text-3xl text-[#2B2B2B]">
                    Where should we send your custom quote?
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#6B6F78] mb-1">Mobile / WhatsApp *</label>
                      <div className="flex items-center rounded-xl border border-[#E9E6E2] overflow-hidden focus-within:border-[#FF8000]">
                        <span className="px-2.5 py-2.5 bg-[#FFF8F0] text-xs font-extrabold border-r border-[#E9E6E2]">
                          +91
                        </span>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="98765 43210"
                          className="w-full px-3 py-2.5 text-sm outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#6B6F78] mb-1">Email</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF8000]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#6B6F78] mb-1">Special notes (optional)</label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Visa needed, vegetarian/Jain meals, private pool villa, anniversary..."
                      className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2 text-sm outline-none focus:border-[#FF8000]"
                    />
                  </div>
                  <label className="flex items-center gap-2 text-xs text-[#2B2B2B] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={whatsappOptIn}
                      onChange={(e) => setWhatsappOptIn(e.target.checked)}
                      className="accent-[#FF8000] h-4 w-4"
                    />
                    <span>Receive itinerary &amp; pricing updates on WhatsApp</span>
                  </label>
                </form>
              )}
            </>
          )}
        </div>

        {/* Bottom Wizard Actions (.pw-ft) */}
        {!referenceId && (
          <div className="pt-5 mt-5 border-t border-[#F0EAE2] flex items-center justify-between gap-3">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setStep((s) => Math.max(1, s - 1));
                }}
                className="rounded-full border border-[#E9E6E2] px-4 py-2 text-xs font-bold text-[#2B2B2B] hover:border-[#FF8000] cursor-pointer"
              >
                ← Back
              </button>
            ) : (
              <span className="text-xs text-[#6B6F78]">Free · Takes 60 seconds</span>
            )}

            {step < 6 ? (
              <button
                type="button"
                onClick={goNext}
                className="rounded-full bg-gradient-to-r from-[#FF9A2E] to-[#E46F00] px-6 py-2.5 text-sm font-extrabold text-white shadow-md hover:brightness-105 cursor-pointer"
              >
                Continue →
              </button>
            ) : (
              <button
                type="submit"
                form="pxwStep6Form"
                disabled={submitting}
                className="rounded-full bg-gradient-to-r from-[#FF9A2E] to-[#E46F00] px-6 py-2.5 text-sm font-extrabold text-white shadow-md hover:brightness-105 cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'Submitting...' : 'Get my custom itinerary →'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function PlanTripModal({
  isOpen,
  onClose,
  preset,
}: {
  isOpen: boolean;
  onClose: () => void;
  preset?: PlanWizardPreset;
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[920px]">
        <PlanTripWizard preset={preset} onClose={onClose} isModal />
      </div>
    </div>
  );
}
