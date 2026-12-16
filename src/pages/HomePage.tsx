import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  DESTINATIONS,
  DURATION_BENTO,
  GOOGLE_REVIEWS,
  HERO_IMAGE,
  PACKAGES,
  PARTNERS,
  TRAVELLER_STORIES,
  TravelStyle,
  WHO_TRAVEL_GROUPS,
  formatINR,
} from '../data/travelData';
import { DestinationVisual } from '../components/DestinationVisual';
import { PackageCard } from '../components/PackageCard';
import { saveTripRecord } from '../utils/tripsStorage';

interface HomePageProps {
  onOpenInquiry: (destination?: string, title?: string) => void;
}

const FEATURED_ESCAPES = [
  {
    name: 'Bali',
    slug: 'bali',
    tag: 'Trending now',
    tagline: 'Temples, rice terraces & private pool villas',
    price: 34999,
    image: DESTINATIONS.find((d) => d.slug === 'bali')?.image || HERO_IMAGE,
  },
  {
    name: 'Maldives',
    slug: 'maldives',
    tag: 'Honeymoon favourite',
    tagline: 'Overwater villas & turquoise lagoons',
    price: 59999,
    image: DESTINATIONS.find((d) => d.slug === 'maldives')?.image || HERO_IMAGE,
  },
  {
    name: 'Kashmir',
    slug: 'kashmir',
    tag: 'In season',
    tagline: 'Dal Lake shikaras, Gulmarg & Pahalgam',
    price: 13164,
    image: DESTINATIONS.find((d) => d.slug === 'kashmir')?.image || HERO_IMAGE,
  },
  {
    name: 'Dubai',
    slug: 'dubai',
    tag: 'Instant e-Visa',
    tagline: 'Skylines, desert safaris & Marina cruises',
    price: 19999,
    image: DESTINATIONS.find((d) => d.slug === 'dubai')?.image || HERO_IMAGE,
  },
  {
    name: 'Europe',
    slug: 'europe',
    tag: 'Bucket list',
    tagline: 'Paris, Swiss Alps & Italian heritage',
    price: 149990,
    image: DESTINATIONS.find((d) => d.slug === 'europe')?.image || HERO_IMAGE,
  },
];

const HERO_TRIP_TYPES = [
  { label: 'Any trip', value: '' },
  { label: 'Honeymoon', value: 'Honeymoon' },
  { label: 'Family', value: 'Family holiday' },
  { label: 'Couple', value: 'Couple getaway' },
  { label: 'Friends', value: 'Friends trip' },
  { label: 'With parents', value: 'With parents' },
  { label: 'Solo', value: 'Solo' },
];

const BUDGET_CHIPS = [
  { id: 'all', label: 'All Destinations', min: 0, max: Infinity },
  { id: 'u50', label: 'Under ₹50K', min: 0, max: 50000 },
  { id: '50_150', label: '₹50K to ₹1.5L', min: 50000, max: 150000 },
  { id: '150_250', label: '₹1.5L to ₹2.5L', min: 150000, max: 250000 },
  { id: 'lux', label: 'Luxury', min: 250000, max: Infinity },
];

function getNext12Months(): string[] {
  const out: string[] = [];
  const now = new Date();
  for (let i = 0; i < 12; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
    out.push(d.toLocaleString('en-IN', { month: 'long', year: 'numeric' }));
  }
  return out;
}

export function HomePage({ onOpenInquiry }: HomePageProps) {
  const navigate = useNavigate();

  // Featured escape slideshow + hover override
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [previewDestName, setPreviewDestName] = useState<string | null>(null);

  useEffect(() => {
    const t = setInterval(() => {
      setFeaturedIdx((i) => (i + 1) % FEATURED_ESCAPES.length);
    }, 5200);
    return () => clearInterval(t);
  }, []);

  const activeShowcase = useMemo(() => {
    if (previewDestName) {
      const matched = DESTINATIONS.find((d) => d.name.toLowerCase() === previewDestName.toLowerCase());
      if (matched) {
        return {
          name: matched.name,
          slug: matched.slug,
          tag: matched.kicker || 'Curated escape',
          tagline: matched.tagline,
          price: matched.startingPrice,
          image: matched.image,
        };
      }
    }
    return FEATURED_ESCAPES[featuredIdx];
  }, [featuredIdx, previewDestName]);

  // Hero "Where to next?" planner state
  const [tripType, setTripType] = useState('');
  const [destInput, setDestInput] = useState('');
  const [whenMonth, setWhenMonth] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [destTab, setDestTab] = useState<'Popular' | 'International' | 'India'>('Popular');
  const [openPopover, setOpenPopover] = useState<'dest' | 'when' | 'who' | null>(null);
  const [destError, setDestError] = useState(false);

  const heroBoxRef = useRef<HTMLFormElement>(null);
  const months = useMemo(() => getNext12Months(), []);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (heroBoxRef.current && !heroBoxRef.current.contains(e.target as Node)) {
        setOpenPopover(null);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPopover(null);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  const autocompleteDests = useMemo(() => {
    const q = destInput.trim().toLowerCase();
    if (q) {
      return DESTINATIONS.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.country.toLowerCase().includes(q) ||
          d.tagline.toLowerCase().includes(q)
      );
    }
    if (destTab === 'International') return DESTINATIONS.filter((d) => d.region === 'International');
    if (destTab === 'India') return DESTINATIONS.filter((d) => d.region === 'Domestic');
    return DESTINATIONS.slice(0, 8);
  }, [destInput, destTab]);

  const travellersLabel = `${adults} Adult${adults > 1 ? 's' : ''}${
    children > 0 ? `, ${children} Child${children > 1 ? 'ren' : ''}` : ''
  }`;

  const handleSelectTripType = (val: string) => {
    setTripType(val);
    if (val === 'Honeymoon' || val === 'Couple getaway') {
      setAdults(2);
      setChildren(0);
    } else if (val === 'Solo') {
      setAdults(1);
      setChildren(0);
    } else if (val === 'Family holiday' && children === 0 && adults < 3) {
      setAdults(2);
      setChildren(1);
    }
  };

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = destInput.trim();
    if (!cleaned) {
      setDestError(true);
      setOpenPopover('dest');
      return;
    }
    const params = new URLSearchParams();
    params.set('d', cleaned);
    if (whenMonth) params.set('m', whenMonth);
    params.set('a', String(adults));
    if (children > 0) params.set('c', String(children));
    if (tripType) params.set('occ', tripType);
    navigate(`/plan-with-experts?${params.toString()}`);
  };

  // Interactive sections state
  const [selectedWho, setSelectedWho] = useState<TravelStyle | ''>('');
  const [selectedBudget, setSelectedBudget] = useState('all');
  const [durationTab, setDurationTab] = useState<'s' | 'm' | 'l'>('s');

  // Rails refs
  const exclRailRef = useRef<HTMLDivElement>(null);
  const itrRailRef = useRef<HTMLDivElement>(null);
  const grevRailRef = useRef<HTMLDivElement>(null);
  const intRailRef = useRef<HTMLDivElement>(null);
  const indRailRef = useRef<HTMLDivElement>(null);
  const stRailRef = useRef<HTMLDivElement>(null);
  const advRailRef = useRef<HTMLDivElement>(null);

  const scrollRail = (ref: React.RefObject<HTMLDivElement | null>, dir: number) => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: dir * Math.max(300, ref.current.clientWidth * 0.8), behavior: 'smooth' });
  };

  const exclusivePackages = useMemo(() => PACKAGES.filter((p) => p.exclusive), []);

  const filteredItineraries = useMemo(() => {
    const b = BUDGET_CHIPS.find((x) => x.id === selectedBudget) || BUDGET_CHIPS[0];
    return PACKAGES.filter(
      (p) =>
        p.startingPrice >= b.min &&
        p.startingPrice < b.max &&
        (!selectedWho || p.who === selectedWho || p.styles.includes(selectedWho))
    );
  }, [selectedBudget, selectedWho]);

  const internationalDests = useMemo(
    () => DESTINATIONS.filter((d) => d.region === 'International'),
    []
  );
  const domesticDests = useMemo(
    () => DESTINATIONS.filter((d) => d.region === 'Domestic'),
    []
  );
  const adventureDests = useMemo(
    () => DESTINATIONS.filter((d) => d.adventure || ['ladakh', 'bali', 'thailand', 'nepal'].includes(d.slug)),
    []
  );

  // Section 18: Bottom Free Quote Form (#qf1)
  const [qDest, setQDest] = useState('');
  const [qFrom, setQFrom] = useState('');
  const [qMonth, setQMonth] = useState('');
  const [qNights, setQNights] = useState('');
  const [qAdults, setQAdults] = useState(2);
  const [qKids, setQKids] = useState(0);
  const [qOccasion, setQOccasion] = useState('Family');
  const [qBudget, setQBudget] = useState('');
  const [qHotel, setQHotel] = useState('4 Star');
  const [qName, setQName] = useState('');
  const [qPhone, setQPhone] = useState('');
  const [qEmail, setQEmail] = useState('');
  const [qNotes, setQNotes] = useState('');
  const [qWa, setQWa] = useState(true);
  const [qStatus, setQStatus] = useState<{ type: 'idle' | 'loading' | 'error' | 'success'; msg?: string; refId?: string }>({
    type: 'idle',
  });

  const qProgress = useMemo(() => {
    let score = 0;
    if (qDest.trim()) score += 20;
    if (qMonth) score += 15;
    if (qOccasion) score += 15;
    if (qHotel) score += 10;
    if (qName.trim().length >= 2) score += 20;
    if (qPhone.replace(/\D/g, '').length >= 8) score += 20;
    return Math.min(100, Math.max(15, score));
  }, [qDest, qMonth, qOccasion, qHotel, qName, qPhone]);

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (qName.trim().length < 2) {
      setQStatus({ type: 'error', msg: 'Please enter your full name.' });
      return;
    }
    if (qPhone.replace(/\D/g, '').length < 8) {
      setQStatus({ type: 'error', msg: 'Please enter a valid 10-digit mobile number.' });
      return;
    }
    setQStatus({ type: 'loading' });
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: qName.trim(),
          phone: qPhone.trim(),
          email: qEmail.trim(),
          destination: qDest.trim() || 'Custom Holiday',
          type: 'homepage-free-quote',
          details: {
            departureCity: qFrom || 'New Delhi',
            month: qMonth || 'Flexible',
            nights: qNights || 'Not sure yet',
            adults: qAdults,
            children: qKids,
            occasion: qOccasion,
            budget: qBudget || 'Flexible',
            hotelTier: qHotel,
            whatsappUpdates: qWa,
            notes: qNotes,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setQStatus({ type: 'error', msg: data.error || 'Could not submit your quote request.' });
      } else {
        setQStatus({
          type: 'success',
          refId: data.referenceId,
          msg: 'Your dedicated ASAP Holidays specialist has received your brief.',
        });
        saveTripRecord({
          referenceId: data.referenceId,
          destination: qDest.trim() || 'Custom Holiday',
          type: 'Free Quote Request',
          submittedAt: data.submittedAt || new Date().toISOString(),
          name: qName.trim(),
          phone: qPhone.trim(),
          email: qEmail.trim(),
          month: qMonth || 'Flexible',
          duration: qNights || 'Custom',
          travellers: `${qAdults} Adults${qKids ? `, ${qKids} Children` : ''}`,
          budget: qBudget,
          hotelTier: qHotel,
          notes: qNotes,
        });
      }
    } catch {
      setQStatus({ type: 'error', msg: 'Network error. Please retry or call +91-11-40014001.' });
    }
  };

  return (
    <div>
      {/* 2. DREAM HOLIDAY SEARCH / HERO (.hero + .pxs) */}
      <section className="relative min-h-[700px] lg:min-h-[760px] flex items-center pt-28 pb-36 overflow-hidden bg-[#1E1915]">
        <DestinationVisual
          src={HERO_IMAGE}
          alt="ASAP Holidays Dream Destinations"
          eager
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,12,8,0.65) 0%, rgba(20,15,10,0.48) 55%, rgba(20,15,10,0.85) 100%)',
          }}
        />

        <div className="wrap relative z-10 w-full">
          {/* Split Hero Card (.pxs: 44% Featured Escape | 56% Planner) */}
          <div className="mx-auto max-w-[1060px] rounded-[28px] bg-white/95 backdrop-blur-md shadow-[0_40px_80px_-24px_rgba(0,0,0,0.6)] border border-white/60 p-3 sm:p-4 grid grid-cols-1 lg:grid-cols-[42%_58%] gap-4 items-stretch">
            {/* 3. TRENDING & 4. FEATURED ESCAPE (.pxv) */}
            <div className="relative min-h-[290px] lg:min-h-[450px] rounded-[20px] overflow-hidden text-white flex flex-col justify-between p-5 bg-[#241B14]">
              <DestinationVisual
                src={activeShowcase.image}
                alt={activeShowcase.name}
                eager
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.12) 45%, rgba(0,0,0,0.82) 100%)',
                }}
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 text-[#2B2B2B] px-3 py-1 text-[11px] font-extrabold tracking-wider uppercase shadow-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF8000]" />
                  {activeShowcase.tag}
                </span>
                <div className="flex items-center gap-1.5">
                  {FEATURED_ESCAPES.map((item, idx) => (
                    <button
                      key={item.slug}
                      type="button"
                      aria-label={`Preview ${item.name}`}
                      onClick={() => {
                        setPreviewDestName(null);
                        setFeaturedIdx(idx);
                      }}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === featuredIdx && !previewDestName ? 'w-5 bg-[#FF8000]' : 'w-2 bg-white/60 hover:bg-white'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="relative z-10">
                <small className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFB066]">
                  Featured escape
                </small>
                <h3 className="font-display font-bold text-3xl sm:text-4xl text-white mt-0.5">
                  {activeShowcase.name}
                </h3>
                <p className="text-xs sm:text-[13px] text-white/85 mt-1 line-clamp-2">
                  {activeShowcase.tagline}
                </p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="inline-block rounded-full bg-black/50 backdrop-blur-xs border border-white/20 px-3 py-1 text-xs font-extrabold text-white">
                    From {formatINR(activeShowcase.price)} / person
                  </span>
                  <Link
                    to={`/${activeShowcase.slug}-tour-packages`}
                    className="text-xs font-extrabold text-[#FFB066] hover:text-white underline-offset-2 hover:underline"
                  >
                    Explore →
                  </Link>
                </div>
              </div>
            </div>

            {/* 5. WHERE TO NEXT? TRIP PLANNING INTERFACE (.pxc) */}
            <form
              ref={heroBoxRef}
              onSubmit={handleHeroSubmit}
              noValidate
              autoComplete="off"
              className="flex flex-col justify-center px-2 sm:px-5 py-2 sm:py-4 relative"
            >
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold tracking-[0.14em] uppercase text-[#E46F00]">
                <b className="text-[#FF8000]">✦</b> Plan with Experts <i className="not-italic text-[#6B6F78]">· Free</i>
              </span>
              <h1 className="mt-1 font-display font-bold text-[34px] sm:text-[44px] leading-[1.05] text-[#2B2B2B]">
                Where to <em className="italic text-[#FF8000]">next?</em>
              </h1>
              <p className="mt-1.5 text-sm text-[#6B6F78]">
                Share the basics – a dedicated ASAP travel expert hand-crafts your itinerary.
              </p>

              {/* Trip Type Selection */}
              <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Trip type">
                {HERO_TRIP_TYPES.map((t) => {
                  const pressed = tripType === t.value;
                  return (
                    <button
                      key={t.label}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => handleSelectTripType(t.value)}
                      className={`rounded-full px-3 py-1.5 text-xs font-bold border transition-all cursor-pointer ${
                        pressed
                          ? 'bg-[#2B2B2B] text-white border-[#2B2B2B]'
                          : 'bg-[#FFF8F0] text-[#5A4A3C] border-[#F0DEC9] hover:border-[#FF8000]'
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>

              {/* 3-Field Search Row (.pxr) */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 relative">
                {/* Destination Field + Autocomplete Popover */}
                <div className="relative">
                  <div
                    onClick={() => setOpenPopover('dest')}
                    className={`rounded-2xl border px-3.5 py-2.5 bg-white cursor-text transition-colors ${
                      destError
                        ? 'border-red-500 ring-2 ring-red-100'
                        : openPopover === 'dest'
                        ? 'border-[#FF8000] ring-2 ring-[#FFF1E3]'
                        : 'border-[#E6DFD6] hover:border-[#FFB066]'
                    }`}
                  >
                    <small className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#9A8E80]">
                      Destination
                    </small>
                    <input
                      type="text"
                      value={destInput}
                      onFocus={() => setOpenPopover('dest')}
                      onChange={(e) => {
                        setDestInput(e.target.value);
                        setDestError(false);
                        setOpenPopover('dest');
                      }}
                      placeholder="Where would you like to go?"
                      aria-label="Destination"
                      className="w-full text-[13.5px] font-bold text-[#21242C] placeholder:text-[#9A8E80] placeholder:font-medium outline-none bg-transparent mt-0.5"
                    />
                  </div>

                  {openPopover === 'dest' && (
                    <div className="absolute left-0 top-full mt-2 w-full sm:w-[390px] rounded-2xl bg-white border border-[#EFE4D7] shadow-2xl p-3.5 z-40">
                      {!destInput.trim() && (
                        <div className="flex items-center justify-between gap-2 pb-2.5 mb-2 border-b border-[#F2EAE0]">
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#6B6F78]">
                            Choose destination
                          </span>
                          <div className="flex gap-1">
                            {(['Popular', 'International', 'India'] as const).map((tab) => (
                              <button
                                key={tab}
                                type="button"
                                onClick={() => setDestTab(tab)}
                                className={`rounded-full px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                                  destTab === tab
                                    ? 'bg-[#FF8000] text-white'
                                    : 'bg-[#FFF5EB] text-[#6B6F78] hover:text-[#21242C]'
                                }`}
                              >
                                {tab}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                      <div className="max-h-60 overflow-y-auto space-y-1">
                        {autocompleteDests.map((d) => (
                          <button
                            key={d.slug}
                            type="button"
                            onMouseEnter={() => setPreviewDestName(d.name)}
                            onMouseLeave={() => setPreviewDestName(null)}
                            onClick={() => {
                              setDestInput(d.name);
                              setDestError(false);
                              setPreviewDestName(d.name);
                              setOpenPopover(whenMonth ? null : 'when');
                            }}
                            className="w-full flex items-center justify-between gap-2.5 rounded-xl p-2 hover:bg-[#FFF8F0] text-left cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <DestinationVisual
                                src={d.image}
                                alt={d.name}
                                className="h-10 w-10 rounded-lg object-cover shrink-0"
                                eager
                              />
                              <div className="min-w-0">
                                <div className="text-xs font-extrabold text-[#2B2B2B] flex items-center gap-1.5">
                                  {d.name}
                                  {d.menuTag && (
                                    <span className="rounded bg-[#FFF1E3] px-1.5 py-0.5 text-[9px] font-extrabold text-[#E46F00]">
                                      {d.menuTag}
                                    </span>
                                  )}
                                </div>
                                <div className="text-[11px] text-[#6B6F78] truncate">{d.tagline}</div>
                              </div>
                            </div>
                            <span className="text-right shrink-0">
                              <small className="block text-[9.5px] text-[#9A8E80]">from</small>
                              <b className="text-xs font-extrabold text-[#2B2B2B] tabular-nums">
                                {formatINR(d.startingPrice)}
                              </b>
                            </span>
                          </button>
                        ))}
                        {destInput.trim() && autocompleteDests.length === 0 && (
                          <button
                            type="button"
                            onClick={() => setOpenPopover('when')}
                            className="w-full rounded-xl bg-[#FFF8F0] p-3 text-left text-xs font-bold text-[#E46F00] cursor-pointer"
                          >
                            ✦ Plan a custom trip to “{destInput.trim()}” →
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* When Field + Month Picker Popover */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenPopover(openPopover === 'when' ? null : 'when')}
                    className={`w-full text-left rounded-2xl border px-3.5 py-2.5 bg-white cursor-pointer transition-colors ${
                      openPopover === 'when'
                        ? 'border-[#FF8000] ring-2 ring-[#FFF1E3]'
                        : 'border-[#E6DFD6] hover:border-[#FFB066]'
                    }`}
                  >
                    <small className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#9A8E80]">
                      When
                    </small>
                    <span className="block text-[13.5px] font-bold text-[#21242C] mt-0.5 truncate">
                      {whenMonth || 'Flexible'}
                    </span>
                  </button>

                  {openPopover === 'when' && (
                    <div className="absolute left-0 sm:right-0 sm:left-auto top-full mt-2 w-full sm:w-[340px] rounded-2xl bg-white border border-[#EFE4D7] shadow-2xl p-4 z-40">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#2B2B2B] mb-2.5">
                        When are you travelling?
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {months.map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => {
                              setWhenMonth(m);
                              setOpenPopover('who');
                            }}
                            className={`rounded-xl border py-2 px-2 text-xs font-bold cursor-pointer ${
                              whenMonth === m
                                ? 'bg-[#FF8000] text-white border-[#FF8000]'
                                : 'bg-white text-[#2B2B2B] border-[#EFE4D7] hover:border-[#FF8000]'
                            }`}
                          >
                            {m.split(' ')[0].slice(0, 3)} <small className="opacity-75">{m.split(' ')[1]}</small>
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setWhenMonth('');
                          setOpenPopover('who');
                        }}
                        className="mt-2.5 w-full rounded-xl border border-[#EFE4D7] py-2 text-xs font-bold text-[#E46F00] hover:bg-[#FFF8F0] cursor-pointer"
                      >
                        I'm flexible with dates
                      </button>
                    </div>
                  )}
                </div>

                {/* Travellers Field + Stepper Popover */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenPopover(openPopover === 'who' ? null : 'who')}
                    className={`w-full text-left rounded-2xl border px-3.5 py-2.5 bg-white cursor-pointer transition-colors ${
                      openPopover === 'who'
                        ? 'border-[#FF8000] ring-2 ring-[#FFF1E3]'
                        : 'border-[#E6DFD6] hover:border-[#FFB066]'
                    }`}
                  >
                    <small className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#9A8E80]">
                      Travellers
                    </small>
                    <span className="block text-[13.5px] font-bold text-[#21242C] mt-0.5 truncate">
                      {travellersLabel}
                    </span>
                  </button>

                  {openPopover === 'who' && (
                    <div className="absolute right-0 top-full mt-2 w-full sm:w-[290px] rounded-2xl bg-white border border-[#EFE4D7] shadow-2xl p-4 z-40 space-y-3">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#2B2B2B]">
                        Who's travelling?
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs font-bold text-[#2B2B2B]">Adults</div>
                          <div className="text-[11px] text-[#6B6F78]">12+ years</div>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setAdults((a) => Math.max(1, a - 1))}
                            className="h-7 w-7 rounded-full border border-[#E9E6E2] font-bold cursor-pointer"
                          >
                            −
                          </button>
                          <span className="text-sm font-bold tabular-nums">{adults}</span>
                          <button
                            type="button"
                            onClick={() => setAdults((a) => Math.min(20, a + 1))}
                            className="h-7 w-7 rounded-full border border-[#E9E6E2] font-bold cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs font-bold text-[#2B2B2B]">Children</div>
                          <div className="text-[11px] text-[#6B6F78]">Under 12</div>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setChildren((c) => Math.max(0, c - 1))}
                            className="h-7 w-7 rounded-full border border-[#E9E6E2] font-bold cursor-pointer"
                          >
                            −
                          </button>
                          <span className="text-sm font-bold tabular-nums">{children}</span>
                          <button
                            type="button"
                            onClick={() => setChildren((c) => Math.min(10, c + 1))}
                            className="h-7 w-7 rounded-full border border-[#E9E6E2] font-bold cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setOpenPopover(null)}
                        className="w-full rounded-xl bg-[#2B2B2B] py-2 text-xs font-bold text-white cursor-pointer"
                      >
                        Done
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="mt-4 w-full h-12 rounded-2xl bg-gradient-to-r from-[#FF9A2E] via-[#FF8000] to-[#E46F00] text-white font-extrabold text-[15px] shadow-[0_14px_26px_-12px_rgba(232,106,0,0.85)] hover:brightness-105 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Plan my journey</span>
                <span>→</span>
              </button>

              <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] font-semibold text-[#5A5D66]">
                <span className="inline-flex items-center gap-1">
                  <b className="text-emerald-600">✓</b> 100% free
                </span>
                <span className="inline-flex items-center gap-1">
                  <b className="text-emerald-600">✓</b> No obligation
                </span>
                <a
                  href="https://wa.me/919205129996?text=Hi%20ASAP%20Holidays,%20help%20me%20plan%20a%20custom%20trip"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#1B8A42] font-bold hover:underline"
                >
                  ✓ WhatsApp an expert
                </a>
                <a
                  href="#reviews"
                  className="inline-flex items-center gap-1.5 ml-auto text-[#2B2B2B] font-bold hover:text-[#E46F00]"
                >
                  <span className="text-[#FBBC04]">★</span> 4.7 (382 reviews)
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 6. WHO'S COMING ALONG & 7. EXCLUSIVE SEASONAL DEALS (.panel) */}
      <section
        className="relative -mt-20 rounded-t-[44px] bg-[#FFF8F0] pt-10 pb-12 z-20"
        aria-label="Who's coming along and Exclusive Deals"
      >
        <div className="wrap">
          {/* Who's coming along? */}
          <div className="text-center">
            <span className="asap-kick">Plan for your people</span>
            <h2 className="asap-ttl asap-ph">
              Who's <em>coming</em> along?
            </h2>

            <div className="relative mt-6">
              <svg
                className="pointer-events-none hidden md:block w-full max-w-[860px] mx-auto -mb-14 h-20 opacity-45"
                viewBox="0 0 860 90"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 60 C 120 0, 220 0, 330 45 S 560 95, 690 40 S 820 0, 860 30"
                  stroke="#E46F00"
                  strokeWidth="1.8"
                  strokeDasharray="6 6"
                />
              </svg>

              <div className="flex flex-wrap justify-center gap-4 sm:gap-7 relative z-10">
                {WHO_TRAVEL_GROUPS.map((group) => {
                  const isActive = selectedWho === group.key;
                  const count = PACKAGES.filter((p) => p.who === group.key || p.styles.includes(group.key)).length;
                  return (
                    <button
                      key={group.key}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setSelectedWho((prev) => (prev === group.key ? '' : group.key));
                        document.getElementById('itin')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="group flex flex-col items-center gap-2 cursor-pointer"
                    >
                      <span
                        className={`block bg-white p-2 pb-1 rounded-md shadow-[0_14px_26px_-16px_rgba(120,60,10,0.45)] transition-all duration-300 group-hover:rotate-0 group-hover:-translate-y-2 ${
                          isActive ? 'ring-2 ring-[#FF8000] rotate-0 -translate-y-2' : ''
                        }`}
                        style={{ transform: isActive ? 'none' : `rotate(${group.rotate})` }}
                      >
                        <DestinationVisual
                          src={group.image}
                          alt={group.label}
                          className="w-[104px] h-[104px] sm:w-[118px] sm:h-[118px] rounded-[3px] object-cover"
                        />
                        <i className="block font-display italic font-semibold text-[15px] leading-7 text-center text-[#2B2B2B]">
                          {group.caption}
                        </i>
                      </span>
                      <span className="text-[13px] font-extrabold text-[#2B2B2B]">{group.label}</span>
                      <span className="text-[11px] font-bold text-[#E46F00] bg-[#FFF1E3] border border-[#FFD7B0] rounded-full px-2.5 py-0.5">
                        {count} trips
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Ornament Divider (.dots3) */}
          <div className="relative mx-auto my-9 h-px w-[min(520px,80%)] bg-gradient-to-r from-transparent via-[#E9C49E] to-transparent">
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FFF8F0] px-3 text-[#FF8000] text-sm">
              ✦
            </span>
          </div>

          {/* Exclusive Deals Boarding Pass Rail (.pb2 + .excl) */}
          <div>
            <div className="text-center mb-5">
              <span className="asap-kick">Only on ASAP Holidays</span>
              <h2 className="asap-ttl asap-ph">
                Exclusive <em>deals</em> this season
              </h2>
            </div>

            <div className="relative">
              <button
                type="button"
                aria-label="Previous exclusive deals"
                onClick={() => scrollRail(exclRailRef, -1)}
                className="arw hidden md:grid absolute -left-4 top-1/2 -translate-y-1/2 z-10 shadow-md"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <div ref={exclRailRef} className="rail asap-excl">
                {exclusivePackages.map((pkg) => (
                  <Link
                    key={pkg.slug}
                    to={`/packages/${pkg.slug}`}
                    className="grid grid-cols-[1fr_124px] bg-white rounded-2xl overflow-hidden shadow-[0_16px_30px_-22px_rgba(120,60,10,0.55),0_0_0_1px_#F2E2D2] hover:-translate-y-1 transition-all"
                  >
                    <div className="grid grid-cols-[84px_1fr] gap-3 items-center p-3 min-w-0">
                      <div className="h-[84px] rounded-xl overflow-hidden shrink-0">
                        <DestinationVisual src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
                      </div>
                      <div className="min-w-0">
                        <span className="inline-block text-[9.5px] font-extrabold tracking-[0.14em] uppercase text-[#E46F00] bg-[#FFF1E3] rounded px-1.5 py-0.5 mb-1">
                          ✦ Exclusive
                        </span>
                        <b className="block font-display font-bold text-[15.5px] leading-snug text-[#2B2B2B] line-clamp-2">
                          {pkg.title}
                        </b>
                        <small className="block text-[11.5px] text-[#6B6F78] mt-1">
                          {pkg.nights} Nights · {pkg.destinationName}
                        </small>
                      </div>
                    </div>

                    <div className="relative border-l-2 border-dashed border-[#EAD3BD] flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#FFF6EC] to-[#FFE9D3] px-2 py-2.5">
                      <span className="absolute -left-2.5 -top-2.5 h-4 w-4 rounded-full bg-[#FFF8F0] border border-[#F2E2D2]" />
                      <span className="absolute -left-2.5 -bottom-2.5 h-4 w-4 rounded-full bg-[#FFF8F0] border border-[#F2E2D2]" />
                      <small className="text-[9.5px] font-bold tracking-[0.1em] uppercase text-[#E46F00]">
                        Starting from
                      </small>
                      <strong className="font-extrabold text-[17px] text-[#2B2B2B] tabular-nums mt-0.5">
                        {formatINR(pkg.startingPrice)}
                      </strong>
                      <span className="text-[10.5px] text-[#6B6F78]">per person</span>
                      <span className="mt-1.5 text-[11px] font-extrabold text-[#E46F00]">View deal →</span>
                    </div>
                  </Link>
                ))}
              </div>

              <button
                type="button"
                aria-label="Next exclusive deals"
                onClick={() => scrollRail(exclRailRef, 1)}
                className="arw hidden md:grid absolute -right-4 top-1/2 -translate-y-1/2 z-10 shadow-md"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. MOST LOVED ITINERARIES + 9. TRAVEL BUSINESS STATISTICS (.itin) */}
      <section className="py-12" id="itin">
        <div className="wrap grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-7 items-start">
          {/* Left Column Stats (.lft + .lstats) */}
          <div className="lg:pt-8">
            <span className="asap-kick">Handpicked for you</span>
            <h2 className="asap-stl relative">
              Most loved <em>itineraries</em>
            </h2>
            <div className="inline-flex items-center gap-2 mt-4 bg-[#FFF1E3] border border-[#FFD7B0] rounded-full px-3.5 py-1.5 font-bold text-xs text-[#2B2B2B]">
              ❤️ Trending this season
            </div>

            <div className="mt-6 rounded-2xl bg-gradient-to-b from-white to-[#FFF5EB] border border-[#F3DCC4] px-4 py-1.5 shadow-[0_10px_26px_-18px_rgba(150,70,0,0.45)] grid grid-cols-3 lg:grid-cols-1">
              <div className="py-3.5 lg:flex items-center gap-3 text-center lg:text-left">
                <b className="font-display font-extrabold text-[28px] lg:text-[34px] leading-none text-[#FF8000] tabular-nums">
                  500<sup className="text-[0.55em]">+</sup>
                </b>
                <span className="block text-[10.5px] lg:text-[11px] font-bold tracking-[0.12em] uppercase text-[#2B2B2B] mt-1 lg:mt-0">
                  International packages
                </span>
              </div>
              <div className="py-3.5 lg:flex items-center gap-3 text-center lg:text-left border-l lg:border-l-0 lg:border-t border-dashed border-[#EFD3B6] pl-2 lg:pl-0">
                <b className="font-display font-extrabold text-[28px] lg:text-[34px] leading-none text-[#FF8000] tabular-nums">
                  100<sup className="text-[0.55em]">+</sup>
                </b>
                <span className="block text-[10.5px] lg:text-[11px] font-bold tracking-[0.12em] uppercase text-[#2B2B2B] mt-1 lg:mt-0">
                  Domestic packages
                </span>
              </div>
              <div className="py-3.5 lg:flex items-center gap-3 text-center lg:text-left border-l lg:border-l-0 lg:border-t border-dashed border-[#EFD3B6] pl-2 lg:pl-0">
                <b className="font-display font-extrabold text-[28px] lg:text-[34px] leading-none text-[#FF8000] tabular-nums">
                  1000<sup className="text-[0.55em]">+</sup>
                </b>
                <span className="block text-[10.5px] lg:text-[11px] font-bold tracking-[0.12em] uppercase text-[#2B2B2B] mt-1 lg:mt-0">
                  Trusted hotels
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Budget Filter Chips + Compact .card2 Rail */}
          <div className="min-w-0">
            <div className="flex items-center justify-between gap-3 flex-wrap mb-4">
              <div className="flex flex-wrap gap-2">
                {BUDGET_CHIPS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    aria-pressed={selectedBudget === b.id}
                    onClick={() => setSelectedBudget(b.id)}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold border transition-colors cursor-pointer ${
                      selectedBudget === b.id
                        ? 'bg-[#FFF1E3] border-[#FF8000] text-[#E46F00]'
                        : 'bg-white border-[#F3D3B4] text-[#5A4A3C] hover:border-[#FF8000]'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
                {selectedWho && (
                  <button
                    type="button"
                    onClick={() => setSelectedWho('')}
                    className="rounded-full px-3 py-1.5 text-xs font-bold bg-[#2B2B2B] text-white cursor-pointer"
                  >
                    {selectedWho} ✕
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous itineraries"
                  onClick={() => scrollRail(itrRailRef, -1)}
                  className="arw"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Next itineraries"
                  onClick={() => scrollRail(itrRailRef, 1)}
                  className="arw"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </div>

            {filteredItineraries.length === 0 ? (
              <div className="rounded-[22px] border border-[#EFE4D7] bg-[#FFF8F0] p-8 text-center space-y-3">
                <h3 className="font-display font-bold text-2xl text-[#2B2B2B]">
                  No sample itineraries match that exact filter combination
                </h3>
                <p className="text-xs sm:text-sm text-[#6B6F78] max-w-md mx-auto">
                  Try viewing all itineraries or ask our New Delhi travel desk to curate a bespoke package in this
                  budget bracket.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedBudget('all');
                      setSelectedWho('');
                    }}
                    className="btn-o"
                  >
                    Show All Itineraries
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry('Custom Holiday', 'Custom Budget Package Quote')}
                    className="btn-enq"
                  >
                    Enquire Now
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div ref={itrRailRef} className="rail asap-itr">
                  {filteredItineraries.map((pkg) => (
                    <PackageCard key={pkg.slug} pkg={pkg} onOpenInquiry={onOpenInquiry} />
                  ))}
                </div>
                <p className="mt-1 text-[11px] text-[#6B6F78]">
                  * Representative starting prices &amp; seasonal offers (demo catalog) — live fares confirmed on request.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 10. WHY TRAVEL WITH ASAP HOLIDAYS? (.why .wy4) */}
      <section className="py-12 bg-gradient-to-b from-white via-[#FFF8F0] to-white">
        <div className="wrap">
          <div className="text-center mb-7">
            <span className="asap-kick">The ASAP promise</span>
            <h2 className="asap-stl">
              Why travel with <em>ASAP Holidays?</em>
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                num: '01',
                kicker: 'Your trip, your way',
                stat: '100%',
                text: 'Customised itineraries, built around your dates and budget',
                image: DESTINATIONS[0].image,
              },
              {
                num: '02',
                kicker: 'Always a call away',
                stat: '24x7',
                text: 'Support before you fly and throughout your trip',
                image: DESTINATIONS[1].image,
              },
              {
                num: '03',
                kicker: 'More holiday, less spend',
                stat: 'Lowest',
                text: 'Great-value deals from our travel partners',
                image: DESTINATIONS[3].image,
              },
              {
                num: '04',
                kicker: 'Paperwork, sorted',
                stat: 'Visa',
                text: 'Assistance for every international holiday',
                image: DESTINATIONS[5].image,
              },
            ].map((item) => (
              <div
                key={item.num}
                className="relative rounded-[20px] bg-white border border-[#F0E2D0] shadow-[0_18px_36px_-26px_rgba(90,45,10,0.5)] overflow-hidden pb-5 flex flex-col"
              >
                <div className="relative aspect-[16/9.5] overflow-hidden">
                  <DestinationVisual src={item.image} alt={item.kicker} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <span className="absolute top-3 left-3 text-xs font-extrabold text-white drop-shadow">
                    {item.kicker}
                  </span>
                  <span className="absolute top-2 right-3 font-display font-bold text-3xl text-white/35">
                    {item.num}
                  </span>
                </div>
                <div className="relative z-10 -mt-5 ml-4 h-11 w-11 rounded-[13px] bg-gradient-to-br from-[#FF9A2E] to-[#E46F00] text-white grid place-items-center shadow-md font-bold text-sm">
                  ✓
                </div>
                <b className="mx-4 mt-2.5 font-display font-bold text-2xl text-[#2B2B2B]">{item.stat}</b>
                <span className="mx-4 mt-1 text-xs sm:text-[13px] text-[#6B6F78] leading-relaxed flex-1">
                  {item.text}
                </span>
                <span className="mx-4 mt-3 h-1 w-10 rounded-full bg-[#FF8000]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CUSTOMER REVIEWS (.grev dark band) */}
      <section
        id="reviews"
        className="py-14 text-white"
        style={{
          background:
            'radial-gradient(60% 70% at 0% 0%, rgba(255,128,0,0.22), rgba(255,128,0,0) 60%), radial-gradient(50% 60% at 100% 100%, rgba(201,160,80,0.18), rgba(201,160,80,0) 60%), linear-gradient(180deg, #221C17, #15110E)',
        }}
      >
        <div className="wrap">
          <div className="text-center mb-8">
            <span className="block font-bold text-[11.5px] tracking-[0.26em] uppercase text-[#E7C27A]">
              Straight from our travellers
            </span>
            <h2 className="mt-1.5 font-display font-bold text-[28px] sm:text-[36px] leading-tight text-white">
              Loved by travellers, rated <em className="italic text-[#FF8000]">4.7 on Google</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-6 items-stretch">
            {/* Award & Google Rating Summary Card */}
            <div className="rounded-[24px] p-6 bg-white/5 border border-[#E7C27A]/35 backdrop-blur-md flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-extrabold tracking-[0.2em] uppercase text-[#FFD76A]">
                  Recognised Excellence
                </span>
                <h3 className="mt-1 font-display font-semibold text-2xl leading-tight text-white">
                  Best Tour &amp; Travel Agency in <em className="italic text-[#FFB066]">Delhi</em>
                </h3>

                <div className="mt-5 rounded-2xl bg-white text-[#2B2B2B] p-4">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#6B6F78]">
                    Google Verified Rating
                  </div>
                  <div className="flex items-center gap-3 mt-1.5">
                    <b className="font-display font-bold text-5xl leading-none">4.7</b>
                    <div>
                      <div className="text-[#FBBC04] tracking-widest text-sm">★★★★★</div>
                      <small className="text-xs font-semibold text-[#7A6E62]">382 verified reviews</small>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {['Custom itineraries', '24x7 WhatsApp', 'Fast visas', 'Verified hotels'].map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/10 text-[#FFD3A1] px-2.5 py-1 text-[11px] font-bold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex flex-col gap-2">
                <a
                  href="https://maps.google.com/?cid=17896696180053332744"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-gradient-to-r from-[#FF9A2E] to-[#E86A00] py-2.5 text-center text-xs font-extrabold text-white hover:brightness-105"
                >
                  Read all Google reviews →
                </a>
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Bali', 'Talk to Our Team')}
                  className="rounded-full border border-white/30 py-2.5 text-center text-xs font-bold text-white hover:bg-white/10 cursor-pointer"
                >
                  Request callback
                </button>
              </div>
            </div>

            {/* Review Cards Rail */}
            <div className="min-w-0 flex flex-col justify-between">
              <div ref={grevRailRef} className="rail asap-grev">
                {GOOGLE_REVIEWS.map((r) => (
                  <article
                    key={r.id}
                    className="rounded-[22px] bg-white text-[#21242C] p-6 flex flex-col justify-between shadow-2xl min-w-[280px]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[#FBBC04] tracking-widest text-sm">★★★★★</span>
                        <span className="rounded-full bg-[#FFF1E3] text-[#E46F00] px-2.5 py-0.5 text-[11px] font-bold">
                          {r.tripTag}
                        </span>
                      </div>
                      <p className="text-[13.5px] leading-relaxed text-[#383C45]">“{r.quote}”</p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#EFE4D7] flex items-center gap-3">
                      <span
                        className="h-9 w-9 rounded-full text-white font-extrabold text-sm grid place-items-center shrink-0"
                        style={{ backgroundColor: r.avatarColor }}
                      >
                        {r.initial}
                      </span>
                      <div>
                        <div className="text-xs font-extrabold text-[#2B2B2B]">{r.author}</div>
                        <div className="text-[11px] text-[#6B6F78]">Verified Google Review · {r.timeAgo}</div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="flex items-center justify-between gap-2 mt-4">
                <span className="text-[11px] text-white/60">
                  * Representative customer review excerpts (demo display)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous reviews"
                    onClick={() => scrollRail(grevRailRef, -1)}
                    className="h-9 w-9 rounded-full border border-white/30 bg-white/10 text-white grid place-items-center hover:bg-[#FF8000] hover:border-[#FF8000] cursor-pointer"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label="Next reviews"
                    onClick={() => scrollRail(grevRailRef, 1)}
                    className="h-9 w-9 rounded-full border border-white/30 bg-white/10 text-white grid place-items-center hover:bg-[#FF8000] hover:border-[#FF8000] cursor-pointer"
                  >
                    ›
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. INTERNATIONAL DESTINATIONS (.dsec.ds-int) */}
      <section className="py-12 bg-gradient-to-b from-white to-[#FFFBF6]" id="destinations">
        <div className="wrap">
          <div className="flex items-end justify-between gap-4 flex-wrap mb-4">
            <div>
              <span className="asap-kick">Go global</span>
              <h2 className="asap-stl">
                International <em>destinations</em>
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-block rounded-full bg-[#FFF1E3] text-[#E46F00] px-3 py-1 text-xs font-extrabold">
                ✈ Abroad
              </span>
              <button type="button" onClick={() => scrollRail(intRailRef, -1)} className="arw" aria-label="Previous">
                ‹
              </button>
              <button type="button" onClick={() => scrollRail(intRailRef, 1)} className="arw" aria-label="Next">
                ›
              </button>
            </div>
          </div>

          <div ref={intRailRef} className="rail asap-drail py-4 px-1">
            {internationalDests.map((d, idx) => (
              <Link
                key={d.slug}
                to={`/${d.slug}-tour-packages`}
                className="relative flex flex-col bg-white rounded-md p-2.5 pb-0 text-[#2B2B2B] shadow-[0_18px_34px_-22px_rgba(60,30,6,0.55),0_2px_6px_rgba(60,30,6,0.08)] hover:scale-[1.03] hover:-translate-y-2 transition-all duration-300"
              >
                <div className="relative aspect-[4/4.4] rounded-[3px] overflow-hidden">
                  <DestinationVisual src={d.image} alt={d.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between">
                    <span className="bg-white/95 text-[#C25E00] text-[9px] font-extrabold tracking-[0.14em] uppercase px-2 py-1 rounded-[3px]">
                      International
                    </span>
                    <span className="grid place-items-center w-9 h-10 bg-[#FFF8F0] border-2 border-dashed border-[#FFB066] text-[#E46F00] font-display italic font-bold text-sm rotate-6">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>
                <div className="py-3 px-1">
                  <small className="block text-[9.5px] font-bold tracking-[0.14em] uppercase text-[#B8893B] truncate">
                    {d.tagline}
                  </small>
                  <b className="block mt-1 font-display italic font-semibold text-2xl leading-none text-[#2B2B2B]">
                    {d.name}
                  </b>
                  <div className="flex items-center justify-between gap-2 mt-3 pt-2.5 border-t border-dashed border-[#E8D6C0]">
                    <span className="font-extrabold text-sm text-[#2B2B2B] tabular-nums">
                      <em className="not-italic text-[10px] font-bold uppercase text-[#9A8E80] mr-1">from</em>
                      {formatINR(d.startingPrice)}
                    </span>
                    <span className="h-7 w-7 rounded-full bg-[#FFF1E3] text-[#E46F00] grid place-items-center text-sm font-extrabold">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 13. INDIA & NEIGHBOURING DESTINATIONS (.dsec.ds-ind) */}
      <section
        className="py-12 border-y border-[#F3D9B9]"
        style={{
          background:
            'radial-gradient(60% 80% at 100% 0%, rgba(255,176,102,0.22), rgba(255,176,102,0) 60%), linear-gradient(180deg, #FFF3E4 0%, #FDEBD6 100%)',
        }}
      >
        <div className="wrap">
          <div className="flex items-end justify-between gap-4 flex-wrap mb-4">
            <div>
              <span className="asap-kick">Closer to home</span>
              <h2 className="asap-stl">
                India &amp; <em>neighbours</em>
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-block rounded-full bg-white text-[#C25E00] px-3 py-1 text-xs font-extrabold">
                🇮🇳 Within India
              </span>
              <button type="button" onClick={() => scrollRail(indRailRef, -1)} className="arw" aria-label="Previous">
                ‹
              </button>
              <button type="button" onClick={() => scrollRail(indRailRef, 1)} className="arw" aria-label="Next">
                ›
              </button>
            </div>
          </div>

          <div ref={indRailRef} className="rail asap-drail py-4 px-1">
            {domesticDests.map((d, idx) => (
              <Link
                key={d.slug}
                to={`/${d.slug}-tour-packages`}
                className="relative flex flex-col bg-[#FFFDF9] rounded-md p-2.5 pb-0 text-[#2B2B2B] shadow-[0_18px_34px_-22px_rgba(60,30,6,0.55),0_2px_6px_rgba(60,30,6,0.08)] hover:scale-[1.03] hover:-translate-y-2 transition-all duration-300"
              >
                <div className="relative aspect-[4/4.4] rounded-[3px] overflow-hidden">
                  <DestinationVisual src={d.image} alt={d.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between">
                    <span className="bg-white/95 text-[#C25E00] text-[9px] font-extrabold tracking-[0.14em] uppercase px-2 py-1 rounded-[3px]">
                      India
                    </span>
                    <span className="grid place-items-center w-9 h-10 bg-[#FFF8F0] border-2 border-dashed border-[#FFB066] text-[#E46F00] font-display italic font-bold text-sm rotate-6">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>
                <div className="py-3 px-1">
                  <small className="block text-[9.5px] font-bold tracking-[0.14em] uppercase text-[#B8893B] truncate">
                    {d.tagline}
                  </small>
                  <b className="block mt-1 font-display italic font-semibold text-2xl leading-none text-[#2B2B2B]">
                    {d.name}
                  </b>
                  <div className="flex items-center justify-between gap-2 mt-3 pt-2.5 border-t border-dashed border-[#E8D6C0]">
                    <span className="font-extrabold text-sm text-[#2B2B2B] tabular-nums">
                      <em className="not-italic text-[10px] font-bold uppercase text-[#9A8E80] mr-1">from</em>
                      {formatINR(d.startingPrice)}
                    </span>
                    <span className="h-7 w-7 rounded-full bg-[#FFF1E3] text-[#E46F00] grid place-items-center text-sm font-extrabold">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 14. HOLIDAYS BY DURATION (.dsec[data-hsec="duration"] + #bento) */}
      <section className="py-14 bg-white">
        <div className="wrap grid grid-cols-1 lg:grid-cols-[270px_1fr] gap-8 items-start">
          <div>
            <span className="asap-kick">However long you have</span>
            <h2 className="asap-stl">
              Holidays by <em>duration</em>
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#6B6F78]">
              Pick the holiday length that matches your leave calendar.
            </p>

            <div className="mt-5 flex lg:flex-col gap-2" role="tablist">
              {[
                { key: 's' as const, label: '3–5 Days', sub: 'Quick international & India breaks' },
                { key: 'm' as const, label: '6–9 Days', sub: 'Classic multi-city immersions' },
                { key: 'l' as const, label: '10+ Days', sub: 'Grand multi-country journeys' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={durationTab === tab.key}
                  onClick={() => setDurationTab(tab.key)}
                  className={`flex-1 text-left rounded-2xl border p-3.5 transition-all cursor-pointer ${
                    durationTab === tab.key
                      ? 'border-[#FF8000] bg-[#FFF1E3] shadow-xs'
                      : 'border-[#EFE4D7] bg-white hover:border-[#FFB066]'
                  }`}
                >
                  <div className="font-extrabold text-sm text-[#2B2B2B]">{tab.label}</div>
                  <div className="hidden sm:block text-[11px] text-[#6B6F78] mt-0.5">{tab.sub}</div>
                </button>
              ))}
            </div>

            <Link
              to="/plan-with-experts"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#E46F00] hover:underline"
            >
              Not sure how long? Ask an expert →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {DURATION_BENTO[durationTab].map((name) => {
              const dest = DESTINATIONS.find((d) => d.name.toLowerCase() === name.toLowerCase());
              if (!dest) return null;
              return (
                <Link
                  key={dest.slug}
                  to={`/${dest.slug}-tour-packages`}
                  className="group relative h-[180px] sm:h-[210px] rounded-2xl overflow-hidden text-white block shadow-md"
                >
                  <DestinationVisual
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/25" />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 text-[#2B2B2B] px-2.5 py-0.5 text-[10px] font-extrabold uppercase">
                    {durationTab === 's' ? '3–5 days' : durationTab === 'm' ? '6–9 days' : '10+ days'}
                  </span>
                  <div className="absolute bottom-3 left-3.5 right-3.5">
                    <small className="block text-[10px] font-bold text-[#FFB066] uppercase tracking-wider truncate">
                      {dest.kicker}
                    </small>
                    <b className="block font-display font-bold text-2xl leading-tight text-white">{dest.name}</b>
                    <div className="mt-1 flex items-center justify-between text-xs font-bold text-white/90">
                      <span>from {formatINR(dest.startingPrice)}</span>
                      <span>→</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 15. TRAVELLER STORIES (.stories dark band) */}
      <section className="py-12 bg-[#0E0E0E] text-white">
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="asap-kick text-[#FFB066]">Real holiday memories</span>
              <h2 className="font-display font-bold text-3xl text-white">
                Stories of our <em className="italic text-[#FF8000]">travellers</em> ♥
              </h2>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <div className="rounded-xl bg-white/10 border border-white/15 px-3 py-1.5">
                <b className="text-white">Google</b> <span className="text-[#FBBC04]">★★★★★</span> <b>4.7</b>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 px-3 py-1.5">
                <b className="text-white">Facebook</b> <span className="text-[#FBBC04]">★★★★★</span> <b>4.9</b>
              </div>
              <div className="hidden sm:flex gap-2">
                <button
                  type="button"
                  onClick={() => scrollRail(stRailRef, -1)}
                  className="h-8 w-8 rounded-full border border-white/25 grid place-items-center hover:bg-[#FF8000] cursor-pointer"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail(stRailRef, 1)}
                  className="h-8 w-8 rounded-full border border-white/25 grid place-items-center hover:bg-[#FF8000] cursor-pointer"
                >
                  ›
                </button>
              </div>
            </div>
          </div>

          <div ref={stRailRef} className="rail asap-srail">
            {TRAVELLER_STORIES.map((story) => (
              <Link
                key={story.id}
                to={`/${story.destinationSlug}-tour-packages`}
                className="group relative aspect-[3/4.2] rounded-t-[90px] rounded-b-[14px] overflow-hidden block border border-white/15"
              >
                <DestinationVisual
                  src={story.image}
                  alt={story.trip}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-3.5 left-3.5 right-3.5">
                  <span className="inline-block rounded bg-[#FF8000] px-2 py-0.5 text-[10px] font-extrabold text-white">
                    {story.location}
                  </span>
                  <div className="mt-1.5 font-display font-bold text-lg text-white leading-tight">{story.trip}</div>
                  <div className="text-[11.5px] text-white/80 mt-0.5">{story.name} · {story.caption}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 16. ADVENTURE HOLIDAYS (.dsec.ds-adv) */}
      <section className="py-12 bg-[#FFFBF6]">
        <div className="wrap">
          <div className="flex items-end justify-between gap-4 flex-wrap mb-4">
            <div>
              <span className="asap-kick">For the bold</span>
              <h2 className="asap-stl">
                Adventures worth <em>chasing</em>
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-block rounded-full bg-[#FFF1E3] text-[#E46F00] px-3 py-1 text-xs font-extrabold">
                ⛰ For the bold
              </span>
              <button type="button" onClick={() => scrollRail(advRailRef, -1)} className="arw" aria-label="Previous">
                ‹
              </button>
              <button type="button" onClick={() => scrollRail(advRailRef, 1)} className="arw" aria-label="Next">
                ›
              </button>
            </div>
          </div>

          <div ref={advRailRef} className="rail asap-drail py-4 px-1">
            {adventureDests.map((d, idx) => (
              <Link
                key={d.slug}
                to={`/${d.slug}-tour-packages`}
                className="relative flex flex-col bg-white rounded-md p-2.5 pb-0 text-[#2B2B2B] shadow-[0_18px_34px_-22px_rgba(60,30,6,0.55),0_2px_6px_rgba(60,30,6,0.08)] hover:scale-[1.03] hover:-translate-y-2 transition-all duration-300"
              >
                <div className="relative aspect-[4/4.4] rounded-[3px] overflow-hidden">
                  <DestinationVisual src={d.image} alt={d.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between">
                    <span className="bg-white/95 text-[#C25E00] text-[9px] font-extrabold tracking-[0.14em] uppercase px-2 py-1 rounded-[3px]">
                      {d.region === 'Domestic' ? 'India' : 'Adventure'}
                    </span>
                    <span className="grid place-items-center w-9 h-10 bg-[#FFF8F0] border-2 border-dashed border-[#FFB066] text-[#E46F00] font-display italic font-bold text-sm rotate-6">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>
                <div className="py-3 px-1">
                  <small className="block text-[9.5px] font-bold tracking-[0.14em] uppercase text-[#B8893B] truncate">
                    {d.tagline}
                  </small>
                  <b className="block mt-1 font-display italic font-semibold text-2xl leading-none text-[#2B2B2B]">
                    {d.name}
                  </b>
                  <div className="flex items-center justify-between gap-2 mt-3 pt-2.5 border-t border-dashed border-[#E8D6C0]">
                    <span className="font-extrabold text-sm text-[#2B2B2B] tabular-nums">
                      <em className="not-italic text-[10px] font-bold uppercase text-[#9A8E80] mr-1">from</em>
                      {formatINR(d.startingPrice)}
                    </span>
                    <span className="h-7 w-7 rounded-full bg-[#FFF1E3] text-[#E46F00] grid place-items-center text-sm font-extrabold">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 17. TALK TO AN EXPERT & 18. GET YOUR FREE QUOTE FORM (.cx#quote) */}
      <section className="py-12" id="quote">
        <div className="wrap grid grid-cols-1 lg:grid-cols-2 rounded-[26px] overflow-hidden shadow-[0_32px_70px_-28px_rgba(30,20,10,0.45)] border border-[#EFE4D7]">
          {/* Left Dark Photorealistic Expert Consultation Panel (.cx-l) */}
          <div className="relative bg-[#1E1915] text-white p-7 sm:p-10 flex flex-col justify-between overflow-hidden">
            <DestinationVisual
              src={DESTINATIONS[1].image}
              alt="ASAP Travel Specialist"
              className="absolute inset-0 w-full h-full object-cover opacity-30"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(155deg, rgba(22,17,13,0.92), rgba(42,31,20,0.86))' }}
            />

            <div className="relative z-10 space-y-5">
              <span className="inline-block rounded-full bg-[#FF8000] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                Up to 15% OFF today
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight text-white">
                Talk to an expert<br />
                to <em className="italic text-[#FFB066]">plan a trip!</em>
              </h2>
              <p className="text-sm text-[#E2D6CB] max-w-md">
                Tell us a little about your trip. A dedicated travel expert builds your itinerary and sends the best price quote.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {[
                  { b: 'Custom itinerary', s: 'Built around your dates & pace' },
                  { b: 'Best price quote', s: 'No hidden charges' },
                  { b: 'Quick callback', s: 'Usually within a few hours' },
                  { b: '24/7 support', s: 'Before you fly & on the trip' },
                ].map((item) => (
                  <li key={item.b} className="rounded-xl bg-white/10 border border-white/10 p-3">
                    <b className="block text-white text-sm">{item.b}</b>
                    <span className="text-[#D4C7B9]">{item.s}</span>
                  </li>
                ))}
              </ul>

              <ol className="grid grid-cols-3 gap-2 pt-2 text-center text-xs">
                <li className="rounded-xl bg-black/30 p-2.5 border border-white/10">
                  <b className="block text-[#FFB066]">1. Share brief</b>
                  <small className="text-white/70">2 minutes</small>
                </li>
                <li className="rounded-xl bg-black/30 p-2.5 border border-white/10">
                  <b className="block text-[#FFB066]">2. Expert calls</b>
                  <small className="text-white/70">Within hours</small>
                </li>
                <li className="rounded-xl bg-black/30 p-2.5 border border-white/10">
                  <b className="block text-[#FFB066]">3. Get quote</b>
                  <small className="text-white/70">Free of cost</small>
                </li>
              </ol>
            </div>

            <div className="relative z-10 mt-7 pt-5 border-t border-white/15 space-y-3">
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+911140014001"
                  className="flex-1 min-w-[160px] rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 hover:bg-white/20 transition tabular-nums"
                >
                  <small className="block text-[10px] uppercase tracking-wider text-[#FFB066]">Call us</small>
                  <b className="text-base text-white">+91-11-40014001</b>
                </a>
                <a
                  href="https://wa.me/919205129996?text=Hi%20I%20am%20looking%20for%20tour%20package"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[160px] rounded-xl bg-[#25D366]/20 border border-[#25D366]/50 px-4 py-2.5 hover:bg-[#25D366]/30 transition tabular-nums"
                >
                  <small className="block text-[10px] uppercase tracking-wider text-[#5EE88E]">WhatsApp</small>
                  <b className="text-base text-white">+91-9205129996</b>
                </a>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/85">
                <b className="text-white">4.7</b>
                <span className="text-[#FBBC04]">★★★★★</span>
                <span>382 Google reviews</span>
              </div>
            </div>
          </div>

          {/* Right Form (#qf1) */}
          <form onSubmit={handleQuoteSubmit} noValidate className="bg-white p-6 sm:p-9 space-y-5">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-3xl text-[#2B2B2B]">Get your free quote</h3>
                <small className="text-xs font-semibold text-[#6B6F78]">No obligation</small>
              </div>
              <div className="mt-2.5 h-1.5 w-full rounded-full bg-[#F3ECE3] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#FF9A2E] to-[#E46F00] transition-all duration-300"
                  style={{ width: `${qProgress}%` }}
                />
              </div>
            </div>

            {qStatus.type === 'success' ? (
              <div className="rounded-2xl bg-[#FFF8F0] border border-[#F2E2D2] p-6 text-center space-y-3">
                <div className="mx-auto h-11 w-11 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center font-bold text-lg">
                  ✓
                </div>
                <h4 className="font-display font-bold text-2xl text-[#2B2B2B]">Quote Request Sent!</h4>
                <p className="text-sm text-[#6B6F78]">
                  Reference ID: <strong className="text-[#21242C] tabular-nums">{qStatus.refId}</strong>.{' '}
                  {qStatus.msg}
                </p>
                <div className="flex flex-wrap justify-center gap-2.5 pt-2">
                  <a
                    href={`https://wa.me/919205129996?text=${encodeURIComponent(
                      `Hi ASAP Holidays! Ref ${qStatus.refId}: Quote request for ${qDest || 'Custom Trip'} (${qMonth || 'Flexible'}, ${qAdults} Adults).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#25D366] px-5 py-2 text-xs font-extrabold text-white"
                  >
                    Send on WhatsApp →
                  </a>
                  <button
                    type="button"
                    onClick={() => setQStatus({ type: 'idle' })}
                    className="rounded-full border border-[#E9E6E2] px-5 py-2 text-xs font-bold text-[#2B2B2B] cursor-pointer"
                  >
                    New inquiry
                  </button>
                </div>
              </div>
            ) : (
              <>
                {qStatus.type === 'error' && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
                    {qStatus.msg}
                  </div>
                )}

                {/* 1. Where & When */}
                <fieldset className="space-y-2.5">
                  <legend className="text-xs font-extrabold uppercase tracking-wider text-[#2B2B2B] flex items-center gap-2 mb-1">
                    <span className="h-5 w-5 rounded-full bg-[#FFF1E3] text-[#E46F00] grid place-items-center text-[11px]">
                      1
                    </span>
                    Where &amp; when
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={qDest}
                      onChange={(e) => setQDest(e.target.value)}
                      placeholder="Destination (e.g. Bali, Kashmir)"
                      className="rounded-xl border border-[#E9E6E2] px-3 py-2 text-sm outline-none focus:border-[#FF8000]"
                    />
                    <input
                      type="text"
                      value={qFrom}
                      onChange={(e) => setQFrom(e.target.value)}
                      placeholder="Departure city (e.g. Delhi)"
                      className="rounded-xl border border-[#E9E6E2] px-3 py-2 text-sm outline-none focus:border-[#FF8000]"
                    />
                    <select
                      value={qMonth}
                      onChange={(e) => setQMonth(e.target.value)}
                      className="rounded-xl border border-[#E9E6E2] px-3 py-2 text-sm bg-white outline-none focus:border-[#FF8000]"
                    >
                      <option value="">Month of travel</option>
                      {months.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                    <select
                      value={qNights}
                      onChange={(e) => setQNights(e.target.value)}
                      className="rounded-xl border border-[#E9E6E2] px-3 py-2 text-sm bg-white outline-none focus:border-[#FF8000]"
                    >
                      <option value="">Select duration</option>
                      <option>2–3 Nights</option>
                      <option>4–5 Nights</option>
                      <option>6–7 Nights</option>
                      <option>8–10 Nights</option>
                      <option>11+ Nights</option>
                    </select>
                  </div>
                </fieldset>

                {/* 2. Who's travelling */}
                <fieldset className="space-y-2.5">
                  <legend className="text-xs font-extrabold uppercase tracking-wider text-[#2B2B2B] flex items-center gap-2 mb-1">
                    <span className="h-5 w-5 rounded-full bg-[#FFF1E3] text-[#E46F00] grid place-items-center text-[11px]">
                      2
                    </span>
                    Who's travelling
                  </legend>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl border border-[#E9E6E2] px-3 py-2 flex items-center justify-between text-xs">
                      <b>Adults (12+)</b>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => setQAdults((a) => Math.max(1, a - 1))} className="h-6 w-6 rounded-full border">−</button>
                        <span className="font-bold tabular-nums">{qAdults}</span>
                        <button type="button" onClick={() => setQAdults((a) => Math.min(20, a + 1))} className="h-6 w-6 rounded-full border">+</button>
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#E9E6E2] px-3 py-2 flex items-center justify-between text-xs">
                      <b>Children</b>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => setQKids((k) => Math.max(0, k - 1))} className="h-6 w-6 rounded-full border">−</button>
                        <span className="font-bold tabular-nums">{qKids}</span>
                        <button type="button" onClick={() => setQKids((k) => Math.min(10, k + 1))} className="h-6 w-6 rounded-full border">+</button>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['Honeymoon', 'Family', 'Friends', 'Solo', 'Group / Corporate'].map((occ) => (
                      <button
                        key={occ}
                        type="button"
                        onClick={() => setQOccasion(occ)}
                        className={`rounded-full px-3 py-1 text-xs font-bold border cursor-pointer ${
                          qOccasion === occ
                            ? 'bg-[#FF8000] text-white border-[#FF8000]'
                            : 'border-[#E9E6E2] text-[#6B6F78]'
                        }`}
                      >
                        {occ}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {/* 3. Budget & Stay */}
                <fieldset className="space-y-2">
                  <legend className="text-xs font-extrabold uppercase tracking-wider text-[#2B2B2B] flex items-center gap-2 mb-1">
                    <span className="h-5 w-5 rounded-full bg-[#FFF1E3] text-[#E46F00] grid place-items-center text-[11px]">
                      3
                    </span>
                    Budget &amp; stay
                  </legend>
                  <div className="flex flex-wrap gap-1.5">
                    {['Under ₹25K', '₹25K – 50K', '₹50K – 1L', '₹1L – 2L', '₹2L+'].map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setQBudget(b)}
                        className={`rounded-full px-3 py-1 text-xs font-bold border cursor-pointer ${
                          qBudget === b
                            ? 'bg-[#FFF1E3] text-[#E46F00] border-[#FF8000]'
                            : 'border-[#E9E6E2] text-[#6B6F78]'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {['3 Star', '4 Star', '5 Star / Luxury'].map((h) => (
                      <button
                        key={h}
                        type="button"
                        onClick={() => setQHotel(h)}
                        className={`rounded-full px-3 py-1 text-xs font-bold border cursor-pointer ${
                          qHotel === h
                            ? 'bg-[#2B2B2B] text-white border-[#2B2B2B]'
                            : 'border-[#E9E6E2] text-[#6B6F78]'
                        }`}
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {/* 4. Your Details */}
                <fieldset className="space-y-2.5">
                  <legend className="text-xs font-extrabold uppercase tracking-wider text-[#2B2B2B] flex items-center gap-2 mb-1">
                    <span className="h-5 w-5 rounded-full bg-[#FFF1E3] text-[#E46F00] grid place-items-center text-[11px]">
                      4
                    </span>
                    Your details
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      required
                      value={qName}
                      onChange={(e) => setQName(e.target.value)}
                      placeholder="Full name *"
                      className="rounded-xl border border-[#E9E6E2] px-3 py-2 text-sm outline-none focus:border-[#FF8000]"
                    />
                    <input
                      type="tel"
                      required
                      value={qPhone}
                      onChange={(e) => setQPhone(e.target.value)}
                      placeholder="+91 98765 43210 *"
                      className="rounded-xl border border-[#E9E6E2] px-3 py-2 text-sm outline-none focus:border-[#FF8000]"
                    />
                  </div>
                  <input
                    type="email"
                    value={qEmail}
                    onChange={(e) => setQEmail(e.target.value)}
                    placeholder="Email (optional)"
                    className="w-full rounded-xl border border-[#E9E6E2] px-3 py-2 text-sm outline-none focus:border-[#FF8000]"
                  />
                  <textarea
                    rows={2}
                    value={qNotes}
                    onChange={(e) => setQNotes(e.target.value)}
                    placeholder="Special occasion, food preferences, places you must see..."
                    className="w-full rounded-xl border border-[#E9E6E2] px-3 py-2 text-sm outline-none focus:border-[#FF8000]"
                  />
                  <label className="flex items-center gap-2 text-xs text-[#2B2B2B] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={qWa}
                      onChange={(e) => setQWa(e.target.checked)}
                      className="accent-[#FF8000] h-4 w-4"
                    />
                    <span>Send my quote &amp; updates on <b>WhatsApp</b></span>
                  </label>
                </fieldset>

                <button
                  type="submit"
                  disabled={qStatus.type === 'loading'}
                  className="w-full h-13 rounded-2xl bg-gradient-to-r from-[#FF9A2E] via-[#FF8000] to-[#E56F00] text-white font-extrabold text-base shadow-[0_16px_30px_-14px_#FF8000] flex items-center justify-between px-6 cursor-pointer hover:brightness-105 disabled:opacity-60"
                >
                  <span>{qStatus.type === 'loading' ? 'Sending...' : 'Get my free quote'}</span>
                  <span className="h-9 w-9 rounded-xl bg-white/20 grid place-items-center">→</span>
                </button>
                <small className="block text-[11px] text-[#6B6F78] text-center">
                  By submitting, you agree to our{' '}
                  <Link to="/privacy-policy" className="underline">
                    Privacy Policy
                  </Link>{' '}
                  and{' '}
                  <Link to="/terms-and-conditions" className="underline">
                    Terms of Use
                  </Link>
                  .
                </small>
              </>
            )}
          </form>
        </div>
      </section>

      {/* 19. ABOUT ASAP HOLIDAYS */}
      <section className="wrap py-10 text-center">
        <small className="block font-bold text-xs tracking-[0.08em] uppercase text-[#6B6F78]">
          About ASAP Holidays
        </small>
        <p className="mt-3 mx-auto max-w-[820px] font-semibold text-base sm:text-xl leading-relaxed text-[#4A4D55]">
          At AsapHolidays.com, we turn your travel dreams into reality with our wide range of{' '}
          <b className="text-[#E46F00]">domestic and international tour packages</b>, flight bookings, customised
          itineraries and all-inclusive holidays.
        </p>
      </section>

      {/* 20. INDUSTRY PARTNERS (.partners dark marquee) */}
      <section className="bg-[#0E0E0E] text-white py-8 mt-4 overflow-hidden">
        <h2 className="text-center font-display font-semibold text-xl tracking-wider mb-5">
          Partnered with the best in the industry
        </h2>
        <div
          className="flex overflow-hidden"
          style={{ maskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)' }}
        >
          <div className="asap-ptr">
            {PARTNERS.map((partner) => (
              <span
                key={`p1-${partner}`}
                className="inline-flex items-center justify-center rounded-lg bg-white text-[#21242C] font-extrabold text-xs tracking-wide px-5 py-2.5 whitespace-nowrap"
              >
                {partner}
              </span>
            ))}
          </div>
          <div className="asap-ptr" aria-hidden="true">
            {PARTNERS.map((partner) => (
              <span
                key={`p2-${partner}`}
                className="inline-flex items-center justify-center rounded-lg bg-white text-[#21242C] font-extrabold text-xs tracking-wide px-5 py-2.5 whitespace-nowrap"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
