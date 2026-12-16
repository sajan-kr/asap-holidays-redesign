import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { PACKAGES, formatINR } from '../data/travelData';
import { DestinationVisual } from '../components/DestinationVisual';
import { PackageCard } from '../components/PackageCard';
import { saveTripRecord } from '../utils/tripsStorage';

interface PackageDetailPageProps {
  onOpenInquiry: (destination?: string, title?: string) => void;
}

type HotelTier = 'threeStar' | 'fourStar' | 'fiveStar';

const TIER_LABELS: Record<HotelTier, { name: string; desc: string }> = {
  threeStar: { name: '3-Star Comfort', desc: 'Clean verified centrally located stays' },
  fourStar: { name: '4-Star Deluxe', desc: 'Most popular resort & villa upgrade' },
  fiveStar: { name: '5-Star Luxury', desc: 'Premium oceanfront or pool suites' },
};

export function PackageDetailPage({ onOpenInquiry }: PackageDetailPageProps) {
  const { slug, pkgSlug } = useParams<{ slug?: string; pkgSlug?: string }>();
  const [searchParams] = useSearchParams();

  const lookupSlug = pkgSlug || slug || searchParams.get('id') || '';
  const destQuery = searchParams.get('d') || '';

  const pkg = useMemo(() => {
    if (lookupSlug) {
      const exact = PACKAGES.find((p) => p.slug === lookupSlug);
      if (exact) return exact;
    }
    if (destQuery) {
      const byDest = PACKAGES.find(
        (p) => p.destinationSlug.toLowerCase() === destQuery.toLowerCase()
      );
      if (byDest) return byDest;
    }
    return undefined;
  }, [lookupSlug, destQuery]);

  const [tier, setTier] = useState<HotelTier>('fourStar');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [openDays, setOpenDays] = useState<number[]>([1, 2]);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const [eqName, setEqName] = useState('');
  const [eqPhone, setEqPhone] = useState('');
  const [eqEmail, setEqEmail] = useState('');
  const [eqMonth, setEqMonth] = useState('Flexible');
  const [eqNotes, setEqNotes] = useState('');
  const [eqState, setEqState] = useState<{
    type: 'idle' | 'loading' | 'error' | 'success';
    msg?: string;
    refId?: string;
  }>({ type: 'idle' });

  useEffect(() => {
    setActivePhotoIdx(0);
    setOpenDays([1, 2]);
    setEqState({ type: 'idle' });
  }, [pkg?.slug]);

  if (!pkg) {
    return (
      <div className="bg-[#FFF8F0] min-h-[70vh] py-20 px-4 text-center">
        <div className="max-w-xl mx-auto rounded-[24px] bg-white border border-[#EFE4D7] p-8 shadow-sm">
          <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E46F00]">
            Itinerary Not Found
          </div>
          <h1 className="mt-2 font-display font-bold text-3xl text-[#2B2B2B]">
            This holiday package could not be located
          </h1>
          <p className="mt-2 text-sm text-[#6B6F78]">
            Explore our live domestic and international packages or configure a custom route from scratch.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/packages" className="btn-o">
              Browse All Packages
            </Link>
            <Link
              to="/plan-with-experts"
              className="rounded-full border border-[#E9E6E2] px-5 py-2.5 text-xs font-bold text-[#2B2B2B] hover:border-[#FF8000]"
            >
              Plan Your Own Trip
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const gallery = pkg.gallery && pkg.gallery.length > 0 ? pkg.gallery : [pkg.image];
  const perPersonEstimate =
    Math.round((pkg.startingPrice * pkg.hotelMultipliers[tier]) / 100) * 100;
  const totalEstimate =
    perPersonEstimate * adults + Math.round(perPersonEstimate * 0.65) * children;

  const relatedPackages = PACKAGES.filter((p) => p.slug !== pkg.slug).slice(0, 4);

  const toggleDay = (day: number) => {
    setOpenDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleInlineEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (eqName.trim().length < 2) {
      setEqState({ type: 'error', msg: 'Please enter your full name.' });
      return;
    }
    if (eqPhone.replace(/\D/g, '').length < 8) {
      setEqState({ type: 'error', msg: 'Please enter a valid 10-digit mobile / WhatsApp number.' });
      return;
    }
    setEqState({ type: 'loading' });
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: eqName.trim(),
          phone: eqPhone.trim(),
          email: eqEmail.trim(),
          destination: pkg.destinationName,
          type: 'package-detail-booking-enquiry',
          details: {
            packageSlug: pkg.slug,
            packageTitle: pkg.title,
            hotelTier: TIER_LABELS[tier].name,
            adults,
            children,
            estimatedTotalINR: totalEstimate,
            preferredMonth: eqMonth,
            notes: eqNotes.trim(),
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setEqState({ type: 'error', msg: data.error || 'Could not submit inquiry. Please retry.' });
      } else {
        saveTripRecord({
          referenceId: data.referenceId,
          destination: pkg.destinationName,
          type: `Package Booking Inquiry (${pkg.durationLabel})`,
          submittedAt: data.submittedAt || new Date().toISOString(),
          name: eqName.trim(),
          phone: eqPhone.trim(),
          email: eqEmail.trim(),
          month: eqMonth,
          duration: pkg.durationLabel,
          travellers: `${adults} Adults${children ? `, ${children} Children` : ''}`,
          hotelTier: TIER_LABELS[tier].name,
          notes: eqNotes.trim() || pkg.title,
        });
        setEqState({ type: 'success', refId: data.referenceId });
      }
    } catch {
      setEqState({ type: 'error', msg: 'Network error. Please retry or call +91-11-40014001.' });
    }
  };

  return (
    <div className="bg-[#FFFDFB] pb-16">
      {/* Dark Header / Breadcrumb Banner */}
      <section className="bg-[#1E1915] text-white border-b border-white/10">
        <div className="wrap py-7 sm:py-8">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-white/70 flex flex-wrap items-center gap-1.5"
          >
            <Link to="/" className="hover:text-[#FFB066]">
              Home
            </Link>
            <span>/</span>
            <Link to="/packages" className="hover:text-[#FFB066]">
              Holidays
            </Link>
            <span>/</span>
            <Link
              to={`/${pkg.destinationSlug}-tour-packages`}
              className="hover:text-[#FFB066]"
            >
              {pkg.destinationName}
            </Link>
            <span>/</span>
            <span className="text-white truncate max-w-xs sm:max-w-md">{pkg.title}</span>
          </nav>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="rounded-full bg-[#FF8000] text-white px-3 py-0.5 uppercase tracking-wider text-[10px]">
                  {pkg.who}
                </span>
                <span className="text-[#FFB066]">{pkg.durationLabel}</span>
                <span className="text-white/40">·</span>
                <span className="text-white/85">{pkg.region}</span>
              </div>

              <h1 className="mt-2.5 font-display font-bold text-3xl sm:text-4xl leading-tight text-white">
                {pkg.title}
              </h1>
              <p className="mt-3 text-sm sm:text-[15px] text-white/80 leading-relaxed">
                {pkg.summary}
              </p>

              {/* Cities Route Trail */}
              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-[#FFB066] font-bold uppercase tracking-wider">Route:</span>
                {pkg.cities.map((city, i) => (
                  <span key={city} className="inline-flex items-center gap-2">
                    <span className="rounded-full bg-white/10 border border-white/15 px-3 py-1 font-semibold text-white">
                      {city}
                    </span>
                    {i < pkg.cities.length - 1 && <span className="text-white/50">→</span>}
                  </span>
                ))}
              </div>
            </div>

            {/* Multi-photo Gallery Switcher */}
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 bg-black/30">
                <DestinationVisual
                  src={gallery[activePhotoIdx] || pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover"
                  eager
                />
              </div>
              {gallery.length > 1 && (
                <div className="mt-2.5 flex items-center gap-2 overflow-x-auto pb-1">
                  {gallery.map((imgUrl, idx) => (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setActivePhotoIdx(idx)}
                      className={`w-16 h-12 rounded-lg overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                        activePhotoIdx === idx
                          ? 'border-[#FF8000] scale-105'
                          : 'border-white/20 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <DestinationVisual
                        src={imgUrl}
                        alt={`${pkg.title} view ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Customizer / Booking Card */}
      <div className="wrap pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Cols */}
          <div className="lg:col-span-8 space-y-7">
            {/* Highlights */}
            <section className="rounded-[22px] border border-[#EFE4D7] bg-white p-6">
              <span className="asap-kick">Overview</span>
              <h2 className="font-display font-bold text-2xl text-[#2B2B2B]">Trip Highlights</h2>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pkg.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#2B2B2B]">
                    <span className="text-[#FF8000] font-extrabold mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Day-by-Day Itinerary */}
            <section className="rounded-[22px] border border-[#EFE4D7] bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <span className="asap-kick">Daily Schedule</span>
                  <h2 className="font-display font-bold text-2xl text-[#2B2B2B]">Day-by-Day Itinerary</h2>
                </div>
                <div className="flex items-center gap-3 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setOpenDays(pkg.itinerary.map((i) => i.day))}
                    className="text-[#E46F00] hover:underline cursor-pointer"
                  >
                    Expand All
                  </button>
                  <span className="text-[#E9E6E2]">|</span>
                  <button
                    type="button"
                    onClick={() => setOpenDays([])}
                    className="text-[#6B6F78] hover:text-[#21242C] cursor-pointer"
                  >
                    Collapse All
                  </button>
                </div>
              </div>

              <div className="divide-y divide-[#F0E6DA] border-t border-[#F0E6DA]">
                {pkg.itinerary.map((item) => {
                  const isOpen = openDays.includes(item.day);
                  return (
                    <div key={item.day} className="py-3.5">
                      <button
                        type="button"
                        onClick={() => toggleDay(item.day)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 text-left py-1 cursor-pointer"
                      >
                        <div className="flex items-baseline gap-3">
                          <span className="rounded-full bg-[#FFF1E3] text-[#E46F00] px-2.5 py-0.5 text-[11px] font-extrabold tabular-nums shrink-0">
                            Day {String(item.day).padStart(2, '0')}
                          </span>
                          <span className="font-display font-bold text-lg text-[#2B2B2B]">
                            {item.title}
                          </span>
                        </div>
                        <span className="text-[#FF8000] text-lg font-bold shrink-0">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="mt-2 pl-2 sm:pl-14 pr-2 space-y-2">
                          <p className="text-sm text-[#6B6F78] leading-relaxed">{item.description}</p>
                          <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#6B6F78] bg-[#FFF8F0] rounded-lg px-3 py-2">
                            <span>
                              <strong className="text-[#2B2B2B]">Meals:</strong> {item.meals}
                            </span>
                            {item.stay && (
                              <span>
                                <strong className="text-[#2B2B2B]">Stay:</strong> {item.stay}
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Sample Hotels Matrix */}
            {pkg.hotels && pkg.hotels.length > 0 && (
              <section className="rounded-[22px] border border-[#EFE4D7] bg-white p-6">
                <span className="asap-kick">Handpicked Stays</span>
                <h2 className="font-display font-bold text-2xl text-[#2B2B2B] mb-4">
                  Hotel Tier Options
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {pkg.hotels.map((h) => (
                    <div
                      key={h.tier}
                      className="rounded-2xl bg-[#FFF8F0] border border-[#EFE0CF] p-4 space-y-1.5"
                    >
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#E46F00]">
                        {h.tier}
                      </div>
                      <div className="text-sm font-bold text-[#2B2B2B]">{h.sampleHotels}</div>
                      <div className="text-xs text-[#6B6F78]">{h.note}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <section className="rounded-[22px] border border-[#EFE4D7] bg-white p-6">
                <h2 className="font-display font-bold text-xl text-[#2B2B2B]">What’s Included</h2>
                <ul className="mt-4 space-y-2.5">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5 text-sm text-[#2B2B2B]">
                      <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-[22px] border border-[#EFE4D7] bg-white p-6">
                <h2 className="font-display font-bold text-xl text-[#2B2B2B]">What’s Excluded</h2>
                <ul className="mt-4 space-y-2.5">
                  {pkg.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-2.5 text-sm text-[#6B6F78]">
                      <span className="text-[#B85400] font-bold mt-0.5">✕</span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Policies */}
            {pkg.policies && pkg.policies.length > 0 && (
              <section className="rounded-[22px] border border-[#EFE4D7] bg-white p-6">
                <h2 className="font-display font-bold text-xl text-[#2B2B2B] mb-3">
                  Booking &amp; Cancellation Policies
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm text-[#6B6F78]">
                  {pkg.policies.map((pol) => (
                    <li key={pol} className="flex items-start gap-2">
                      <span className="text-[#FF8000]">•</span>
                      <span>{pol}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Inline Quick Booking & Custom Quote Form */}
            <section
              id="quick-enquire"
              className="rounded-[22px] border border-[#EFE0CF] bg-[#FFF8F0] p-6 sm:p-7"
            >
              <span className="asap-kick">Book or Customise This Itinerary</span>
              <h2 className="font-display font-bold text-2xl text-[#2B2B2B]">
                Request Confirmed Quote for {pkg.destinationName}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#6B6F78]">
                Selected configuration: <strong className="text-[#2B2B2B]">{TIER_LABELS[tier].name}</strong> ·{' '}
                <strong className="text-[#2B2B2B]">
                  {adults} Adults{children ? `, ${children} Children` : ''}
                </strong>{' '}
                · Estimated <strong className="text-[#E46F00] tabular-nums">{formatINR(totalEstimate)}</strong>
              </p>

              {eqState.type === 'success' ? (
                <div className="mt-4 rounded-2xl bg-white border border-[#EFE4D7] p-6 text-center space-y-2.5">
                  <div className="mx-auto h-10 w-10 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center font-bold">
                    ✓
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#2B2B2B]">Package Inquiry Confirmed!</h3>
                  <p className="text-xs sm:text-sm text-[#6B6F78]">
                    Reference ID: <strong className="text-[#E46F00] tabular-nums">{eqState.refId}</strong>. Our{' '}
                    {pkg.destinationName} desk will confirm room &amp; flight availability on{' '}
                    <strong>{eqPhone}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setEqState({ type: 'idle' })}
                    className="btn-enq mt-1"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInlineEnquiry} noValidate className="mt-4 space-y-3">
                  {eqState.type === 'error' && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
                      {eqState.msg}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={eqName}
                      onChange={(e) => setEqName(e.target.value)}
                      placeholder="Full Name *"
                      className="rounded-xl border border-[#E9E6E2] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#FF8000]"
                    />
                    <input
                      type="tel"
                      required
                      value={eqPhone}
                      onChange={(e) => setEqPhone(e.target.value)}
                      placeholder="Mobile / WhatsApp (+91) *"
                      className="rounded-xl border border-[#E9E6E2] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#FF8000]"
                    />
                    <input
                      type="email"
                      value={eqEmail}
                      onChange={(e) => setEqEmail(e.target.value)}
                      placeholder="Email Address (optional)"
                      className="rounded-xl border border-[#E9E6E2] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#FF8000]"
                    />
                    <select
                      value={eqMonth}
                      onChange={(e) => setEqMonth(e.target.value)}
                      aria-label="Preferred travel window"
                      className="rounded-xl border border-[#E9E6E2] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#FF8000]"
                    >
                      <option value="Flexible">Preferred Dates: Flexible</option>
                      <option value="This Month">Within 30 Days</option>
                      <option value="Next 2–3 Months">Next 2–3 Months</option>
                      <option value="3–6 Months Ahead">3–6 Months Ahead</option>
                    </select>
                  </div>
                  <textarea
                    rows={2}
                    value={eqNotes}
                    onChange={(e) => setEqNotes(e.target.value)}
                    placeholder="Departure city, flight preference, room upgrades, or dietary notes..."
                    className="w-full rounded-xl border border-[#E9E6E2] bg-white px-3.5 py-2 text-sm outline-none focus:border-[#FF8000]"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] text-[#6B6F78]">
                      Sample prices shown — exact airfare &amp; hotel availability confirmed before payment.
                    </span>
                    <button
                      type="submit"
                      disabled={eqState.type === 'loading'}
                      className="btn-o disabled:opacity-60"
                    >
                      {eqState.type === 'loading' ? 'Sending...' : 'Request Quote / Book Token'}
                    </button>
                  </div>
                </form>
              )}
            </section>
          </div>

          {/* Right 4 Cols Sticky Price & Customizer Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="rounded-[24px] border border-[#EFE4D7] bg-white p-6 shadow-[0_18px_36px_-22px_rgba(90,45,10,0.45)]">
              <div className="text-xs font-bold uppercase tracking-wider text-[#E46F00]">
                {TIER_LABELS[tier].name}
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-[#2B2B2B] tabular-nums font-display">
                  {formatINR(perPersonEstimate)}
                </span>
                <span className="text-xs text-[#6B6F78]">{pkg.priceNote}</span>
              </div>

              {/* Stay Category Selector */}
              <div className="mt-5">
                <div className="text-xs font-bold text-[#6B6F78] mb-2">Select Hotel Category</div>
                <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#FFF8F0] p-1 border border-[#EFE0CF]">
                  {(['threeStar', 'fourStar', 'fiveStar'] as HotelTier[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTier(key)}
                      className={`rounded-lg py-2 px-2 text-xs font-bold transition-colors cursor-pointer ${
                        tier === key
                          ? 'bg-[#FF8000] text-white shadow-xs'
                          : 'text-[#2B2B2B] hover:text-[#E46F00]'
                      }`}
                    >
                      {TIER_LABELS[key].name.split(' ')[0]}
                    </button>
                  ))}
                </div>
                <div className="mt-1.5 text-xs text-[#6B6F78]">{TIER_LABELS[tier].desc}</div>
              </div>

              {/* Traveller Count Steppers */}
              <div className="mt-5 space-y-3 border-t border-[#F0E6DA] pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-[#2B2B2B]">Adults</div>
                    <div className="text-[11px] text-[#6B6F78]">12+ years</div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setAdults((a) => Math.max(1, a - 1))}
                      aria-label="Decrease adults"
                      className="h-8 w-8 rounded-full border border-[#E9E6E2] font-bold hover:border-[#FF8000] cursor-pointer"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm font-bold tabular-nums">{adults}</span>
                    <button
                      type="button"
                      onClick={() => setAdults((a) => Math.min(12, a + 1))}
                      aria-label="Increase adults"
                      className="h-8 w-8 rounded-full border border-[#E9E6E2] font-bold hover:border-[#FF8000] cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-[#2B2B2B]">Children</div>
                    <div className="text-[11px] text-[#6B6F78]">2–11 years</div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setChildren((c) => Math.max(0, c - 1))}
                      aria-label="Decrease children"
                      className="h-8 w-8 rounded-full border border-[#E9E6E2] font-bold hover:border-[#FF8000] cursor-pointer"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm font-bold tabular-nums">{children}</span>
                    <button
                      type="button"
                      onClick={() => setChildren((c) => Math.min(8, c + 1))}
                      aria-label="Increase children"
                      className="h-8 w-8 rounded-full border border-[#E9E6E2] font-bold hover:border-[#FF8000] cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl bg-[#FFF8F0] px-4 py-3 border border-[#EFE0CF]">
                <span className="text-xs font-bold text-[#6B6F78]">
                  Total Estimate ({adults + children} pax)
                </span>
                <span className="text-base font-extrabold text-[#2B2B2B] tabular-nums">
                  {formatINR(totalEstimate)}
                </span>
              </div>

              <div className="mt-5 space-y-2.5">
                <Link
                  to={`/plan-with-experts?package=${pkg.slug}&tier=${tier}&adults=${adults}&children=${children}`}
                  className="btn-o w-full justify-between"
                >
                  <span>Customise This Itinerary</span>
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    onOpenInquiry(
                      pkg.destinationName,
                      `Reserve / Quote: ${pkg.title} (${TIER_LABELS[tier].name}, ${adults} Adults${
                        children ? `, ${children} Kids` : ''
                      })`
                    )
                  }
                  className="w-full rounded-full border border-[#2B2B2B] bg-[#2B2B2B] hover:bg-black text-white px-5 py-2.5 text-xs font-bold transition-colors cursor-pointer"
                >
                  Reserve with ₹5,000 Token / Get Callback
                </button>
                <a
                  href={`https://wa.me/919205129996?text=${encodeURIComponent(
                    `Hi ASAP Holidays! Please share details for "${pkg.title}" (${TIER_LABELS[tier].name}, ${adults} Adults${
                      children ? `, ${children} Kids` : ''
                    }).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center rounded-full border border-[#25D366]/40 bg-[#EAFBF0] text-[#17803D] py-2.5 text-xs font-extrabold hover:bg-[#DDF7E6] transition-colors"
                >
                  WhatsApp Package Expert →
                </a>
              </div>
              <p className="mt-3 text-center text-[11px] text-[#6B6F78]">
                Indicative sample rate (demo) · Reserve Now, Pay Later · Balance adjusted on final booking.
              </p>
            </div>
          </aside>
        </div>

        {/* Related Packages Rail */}
        <section className="mt-14">
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <span className="asap-kick">Keep Exploring</span>
              <h2 className="asap-stl">
                More <em>Most-Loved</em> Itineraries
              </h2>
            </div>
            <Link to="/packages" className="text-xs font-bold text-[#E46F00] hover:underline">
              View all packages →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedPackages.map((rel) => (
              <PackageCard key={rel.slug} pkg={rel} onOpenInquiry={onOpenInquiry} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
