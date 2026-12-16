import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Pause, Play, Search, Users } from 'lucide-react';
import {
  DESTINATIONS,
  DURATION_BENTO,
  GOOGLE_REVIEWS,
  HERO_IMAGE,
  HERO_VIDEO,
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

  // Travel video banner controls
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [videoPaused, setVideoPaused] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const toggleHeroVideo = () => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {
        // ignore autoplay block if browser enforces it
      });
      setVideoPaused(false);
    } else {
      vid.pause();
      setVideoPaused(true);
    }
  };

  // Hero compact search bar state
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
    children > 0 ? `, ${children} Child` : ''
  }${tripType ? ` · ${tripType}` : ''}`;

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

  // Bottom Free Quote Form (#qf1)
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
      {/* COMPACT CINEMATIC TRAVEL VIDEO HERO (~450–490px desktop, ~340–380px mobile) */}
      <section className="relative min-h-[340px] sm:min-h-[380px] lg:h-[480px] flex items-center py-6 lg:py-0 bg-[#16120E]">
        {/* Inner clipped background wrapper so search dropdown popovers never get clipped */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <DestinationVisual
            src={HERO_IMAGE}
            alt="ASAP Holidays Scenic Travel Destinations"
            eager
            className="absolute inset-0 w-full h-full object-cover"
          />
          {!videoError && (
            <video
              ref={heroVideoRef}
              src={HERO_VIDEO}
              poster={HERO_IMAGE}
              autoPlay
              muted
              loop
              playsInline
              onError={() => setVideoError(true)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(14,10,7,0.52) 0%, rgba(16,12,8,0.44) 50%, rgba(14,10,7,0.78) 100%)',
            }}
          />
        </div>

        {/* Pause / Play Video Toggle */}
        {!videoError && (
          <button
            type="button"
            onClick={toggleHeroVideo}
            aria-label={videoPaused ? 'Play background travel video' : 'Pause background travel video'}
            className="absolute bottom-3 right-4 z-20 inline-flex items-center gap-1.5 rounded-lg bg-black/55 hover:bg-black/75 border border-white/25 backdrop-blur-sm px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors cursor-pointer"
          >
            {videoPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            <span>{videoPaused ? 'Play' : 'Pause'}</span>
          </button>
        )}

        <div className="wrap relative z-30 w-full">
          <div className="max-w-[920px] mx-auto text-center">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FFB066]">
              Curated India &amp; Worldwide Holidays · IATA Accredited
            </span>
            <h1 className="mt-1.5 font-display font-bold text-[28px] sm:text-[38px] lg:text-[42px] leading-[1.08] text-white drop-shadow-sm">
              Customised Holidays, <em className="italic text-[#FFB066]">Crafted Around You</em>
            </h1>
            <p className="mt-1.5 text-[13px] sm:text-[14.5px] text-white/90 max-w-2xl mx-auto">
              Tailor-made itineraries across Bali, Maldives, Kashmir, Dubai &amp; Europe — starting ₹13,164 per person.
            </p>
          </div>

          {/* Compact Search Bar (46px controls) */}
          <form
            ref={heroBoxRef}
            onSubmit={handleHeroSubmit}
            noValidate
            autoComplete="off"
            className="mt-4 mx-auto max-w-[920px] rounded-xl bg-white/95 backdrop-blur-md shadow-[0_18px_40px_-14px_rgba(0,0,0,0.55)] border border-white/75 p-1.5 relative"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.95fr_1.1fr_auto] gap-1.5 items-stretch">
              {/* Destination Field + Autocomplete Popover */}
              <div className="relative">
                <div
                  onClick={() => setOpenPopover('dest')}
                  className={`h-[46px] rounded-lg border px-3 bg-white flex items-center gap-2 cursor-text transition-colors ${
                    destError
                      ? 'border-red-500 ring-2 ring-red-100'
                      : openPopover === 'dest'
                      ? 'border-[#FF8000] ring-2 ring-[#FFF1E3]'
                      : 'border-[#E6DFD6] hover:border-[#FFB066]'
                  }`}
                >
                  <MapPin className="h-4 w-4 text-[#FF8000] shrink-0" />
                  <div className="min-w-0 flex-1 text-left">
                    <label htmlFor="hero-dest-input" className="block text-[9.5px] font-extrabold uppercase tracking-[0.12em] text-[#9A8E80] leading-none">
                      Destination
                    </label>
                    <input
                      id="hero-dest-input"
                      type="text"
                      value={destInput}
                      onFocus={() => setOpenPopover('dest')}
                      onChange={(e) => {
                        setDestInput(e.target.value);
                        setDestError(false);
                        setOpenPopover('dest');
                      }}
                      placeholder="Where would you like to go?"
                      className="w-full text-[13px] font-bold text-[#21242C] placeholder:text-[#9A8E80] placeholder:font-medium outline-none bg-transparent leading-tight mt-0.5"
                    />
                  </div>
                </div>

                {openPopover === 'dest' && (
                  <div className="absolute left-0 top-full mt-1.5 w-full sm:w-[390px] rounded-xl bg-white border border-[#EFE4D7] shadow-2xl p-3 z-50 text-left">
                    {!destInput.trim() && (
                      <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-[#F2EAE0]">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#6B6F78]">
                          Choose destination
                        </span>
                        <div className="flex gap-1">
                          {(['Popular', 'International', 'India'] as const).map((tab) => (
                            <button
                              key={tab}
                              type="button"
                              onClick={() => setDestTab(tab)}
                              className={`rounded-md px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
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
                          onClick={() => {
                            setDestInput(d.name);
                            setDestError(false);
                            setOpenPopover(whenMonth ? null : 'when');
                          }}
                          className="w-full flex items-center justify-between gap-2.5 rounded-lg p-1.5 hover:bg-[#FFF8F0] text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <DestinationVisual
                              src={d.image}
                              alt={d.name}
                              className="h-9 w-9 rounded-md object-cover shrink-0"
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
                          className="w-full rounded-lg bg-[#FFF8F0] p-2.5 text-left text-xs font-bold text-[#E46F00] cursor-pointer"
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
                  className={`w-full h-[46px] text-left rounded-lg border px-3 bg-white flex items-center gap-2 cursor-pointer transition-colors ${
                    openPopover === 'when'
                      ? 'border-[#FF8000] ring-2 ring-[#FFF1E3]'
                      : 'border-[#E6DFD6] hover:border-[#FFB066]'
                  }`}
                >
                  <Calendar className="h-4 w-4 text-[#FF8000] shrink-0" />
                  <div className="min-w-0 flex-1">
                    <small className="block text-[9.5px] font-extrabold uppercase tracking-[0.12em] text-[#9A8E80] leading-none">
                      Travel Month
                    </small>
                    <span className="block text-[13px] font-bold text-[#21242C] mt-0.5 truncate leading-tight">
                      {whenMonth || 'Flexible Dates'}
                    </span>
                  </div>
                </button>

                {openPopover === 'when' && (
                  <div className="absolute left-0 sm:right-0 sm:left-auto top-full mt-1.5 w-full sm:w-[330px] rounded-xl bg-white border border-[#EFE4D7] shadow-2xl p-3.5 z-50 text-left">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#2B2B2B] mb-2">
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
                          className={`rounded-lg border py-1.5 px-2 text-xs font-bold cursor-pointer ${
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
                      className="mt-2 w-full rounded-lg border border-[#EFE4D7] py-1.5 text-xs font-bold text-[#E46F00] hover:bg-[#FFF8F0] cursor-pointer"
                    >
                      I'm flexible with dates
                    </button>
                  </div>
                )}
              </div>

              {/* Travellers & Trip Type Field + Popover */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenPopover(openPopover === 'who' ? null : 'who')}
                  className={`w-full h-[46px] text-left rounded-lg border px-3 bg-white flex items-center gap-2 cursor-pointer transition-colors ${
                    openPopover === 'who'
                      ? 'border-[#FF8000] ring-2 ring-[#FFF1E3]'
                      : 'border-[#E6DFD6] hover:border-[#FFB066]'
                  }`}
                >
                  <Users className="h-4 w-4 text-[#FF8000] shrink-0" />
                  <div className="min-w-0 flex-1">
                    <small className="block text-[9.5px] font-extrabold uppercase tracking-[0.12em] text-[#9A8E80] leading-none">
                      Travellers &amp; Style
                    </small>
                    <span className="block text-[13px] font-bold text-[#21242C] mt-0.5 truncate leading-tight">
                      {travellersLabel}
                    </span>
                  </div>
                </button>

                {openPopover === 'who' && (
                  <div className="absolute right-0 top-full mt-1.5 w-full sm:w-[310px] rounded-xl bg-white border border-[#EFE4D7] shadow-2xl p-3.5 z-50 space-y-3 text-left">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#2B2B2B]">
                      Travellers &amp; Trip Style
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
                    <div className="pt-2 border-t border-[#F2EAE0]">
                      <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#6B6F78] mb-1.5">
                        Trip Occasion
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {HERO_TRIP_TYPES.map((t) => (
                          <button
                            key={t.label}
                            type="button"
                            onClick={() => handleSelectTripType(t.value)}
                            className={`rounded-md px-2 py-1 text-[11px] font-bold border cursor-pointer ${
                              tripType === t.value
                                ? 'bg-[#FF8000] text-white border-[#FF8000]'
                                : 'bg-[#FFF8F0] text-[#5A4A3C] border-[#F0DEC9]'
                            }`}
                          >
                            {t.label}
                          </button>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpenPopover(null)}
                      className="w-full rounded-lg bg-[#2B2B2B] py-2 text-xs font-bold text-white cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                )}
              </div>

              {/* Search / Plan CTA */}
              <button
                type="submit"
                className="h-[46px] px-5 rounded-lg bg-gradient-to-r from-[#FF9A2E] via-[#FF8000] to-[#E46F00] text-white font-extrabold text-[13.5px] shadow-md hover:brightness-105 transition flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Search className="h-4 w-4" />
                <span>Plan My Trip</span>
              </button>
            </div>
          </form>

          {/* Compact Quick Links & Rating Strip */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11.5px] font-semibold text-white/90">
            <span className="text-white/70">Popular:</span>
            <Link to="/honeymoon-packages" className="hover:text-[#FFB066] transition-colors">
              Honeymoon
            </Link>
            <span className="text-white/40">·</span>
            <Link to="/packages?style=FAMILY" className="hover:text-[#FFB066] transition-colors">
              Family
            </Link>
            <span className="text-white/40">·</span>
            <Link to="/luxury-tour-packages" className="hover:text-[#FFB066] transition-colors">
              Luxury
            </Link>
            <span className="text-white/40">·</span>
            <Link to="/weekend-getaways" className="hover:text-[#FFB066] transition-colors">
              Weekend Breaks
            </Link>
            <span className="hidden sm:inline text-white/40">|</span>
            <a href="#reviews" className="inline-flex items-center gap-1 font-bold text-white hover:text-[#FFB066]">
              <span className="text-[#FBBC04]">★</span> 4.7/5 Google (382 reviews)
            </a>
            <span className="hidden sm:inline text-white/40">|</span>
            <a
              href="https://wa.me/919205129996?text=Hi%20ASAP%20Holidays,%20help%20me%20plan%20a%20custom%20trip"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#5EE88E] font-bold hover:underline"
            >
              WhatsApp an Expert
            </a>
          </div>
        </div>
      </section>

      {/* WHO'S COMING ALONG & EXCLUSIVE SEASONAL DEALS */}
      <section className="bg-[#FFF8F0] py-9 lg:py-11 border-b border-[#F2E2D0]" aria-label="Who's coming along and Exclusive Deals">
        <div className="wrap">
          <div className="text-center">
            <span className="asap-kick">Plan for your people</span>
            <h2 className="asap-ttl">
              Who's <em>coming</em> along?
            </h2>

            <div className="mt-5 flex flex-wrap justify-center gap-4 sm:gap-6">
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
                    className="group flex flex-col items-center gap-1.5 cursor-pointer"
                  >
                    <span
                      className={`block bg-white p-1.5 pb-1 rounded-md shadow-[0_10px_20px_-14px_rgba(120,60,10,0.45)] transition-all duration-300 group-hover:rotate-0 group-hover:-translate-y-1.5 ${
                        isActive ? 'ring-2 ring-[#FF8000] rotate-0 -translate-y-1.5' : ''
                      }`}
                      style={{ transform: isActive ? 'none' : `rotate(${group.rotate})` }}
                    >
                      <DestinationVisual
                        src={group.image}
                        alt={group.label}
                        className="w-[88px] h-[88px] sm:w-[100px] sm:h-[100px] rounded-[3px] object-cover"
                      />
                      <i className="block font-display italic font-semibold text-[14px] leading-6 text-center text-[#2B2B2B]">
                        {group.caption}
                      </i>
                    </span>
                    <span className="text-[12.5px] font-extrabold text-[#2B2B2B]">{group.label}</span>
                    <span className="text-[10.5px] font-bold text-[#E46F00] bg-[#FFF1E3] border border-[#FFD7B0] rounded-full px-2 py-0.5">
                      {count} trips
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative mx-auto my-7 h-px w-[min(460px,80%)] bg-gradient-to-r from-transparent via-[#E9C49E] to-transparent">
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FFF8F0] px-3 text-[#FF8000] text-xs">
              ✦
            </span>
          </div>

          {/* Exclusive Deals Boarding Pass Rail */}
          <div>
            <div className="flex items-end justify-between gap-4 mb-4">
              <div>
                <span className="asap-kick">Only on ASAP Holidays</span>
                <h2 className="asap-ttl">
                  Exclusive <em>deals</em> this season
                </h2>
              </div>
              <div className="hidden md:flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous exclusive deals"
                  onClick={() => scrollRail(exclRailRef, -1)}
                  className="arw"
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label="Next exclusive deals"
                  onClick={() => scrollRail(exclRailRef, 1)}
                  className="arw"
                >
                  ›
                </button>
              </div>
            </div>

            <div ref={exclRailRef} className="rail asap-excl">
              {exclusivePackages.map((pkg) => (
                <Link
                  key={pkg.slug}
                  to={`/packages/${pkg.slug}`}
                  className="grid grid-cols-[1fr_118px] bg-white rounded-xl overflow-hidden shadow-[0_12px_24px_-18px_rgba(120,60,10,0.45),0_0_0_1px_#F2E2D2] hover:-translate-y-1 transition-all"
                >
                  <div className="grid grid-cols-[78px_1fr] gap-2.5 items-center p-2.5 min-w-0">
                    <div className="h-[78px] rounded-lg overflow-hidden shrink-0">
                      <DestinationVisual src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <span className="inline-block text-[9px] font-extrabold tracking-[0.12em] uppercase text-[#E46F00] bg-[#FFF1E3] rounded px-1.5 py-0.5 mb-1">
                        ✦ Exclusive
                      </span>
                      <b className="block font-display font-bold text-[15px] leading-snug text-[#2B2B2B] line-clamp-2">
                        {pkg.title}
                      </b>
                      <small className="block text-[11px] text-[#6B6F78] mt-0.5">
                        {pkg.nights} Nights · {pkg.destinationName}
                      </small>
                    </div>
                  </div>

                  <div className="relative border-l-2 border-dashed border-[#EAD3BD] flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#FFF6EC] to-[#FFE9D3] px-2 py-2">
                    <span className="absolute -left-2 -top-2 h-3.5 w-3.5 rounded-full bg-[#FFF8F0] border border-[#F2E2D2]" />
                    <span className="absolute -left-2 -bottom-2 h-3.5 w-3.5 rounded-full bg-[#FFF8F0] border border-[#F2E2D2]" />
                    <small className="text-[9px] font-bold tracking-[0.08em] uppercase text-[#E46F00]">
                      Starting from
                    </small>
                    <strong className="font-extrabold text-[16px] text-[#2B2B2B] tabular-nums mt-0.5">
                      {formatINR(pkg.startingPrice)}
                    </strong>
                    <span className="text-[10px] text-[#6B6F78]">per person</span>
                    <span className="mt-1 text-[10.5px] font-extrabold text-[#E46F00]">View deal →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MOST LOVED ITINERARIES — Full-width 4-up Package Card Rail */}
      <section className="py-10 lg:py-11 bg-white" id="itin">
        <div className="wrap">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5">
            <div>
              <span className="asap-kick">Handpicked for you</span>
              <h2 className="asap-stl">
                Most loved <em>itineraries</em>
              </h2>
            </div>

            {/* Compact Travel Business Stats Bar */}
            <div className="inline-flex flex-wrap items-center gap-4 sm:gap-6 rounded-xl bg-[#FFF8F0] border border-[#F3DCC4] px-4 py-2 text-xs">
              <div className="flex items-baseline gap-1.5">
                <b className="font-display font-extrabold text-xl text-[#FF8000] tabular-nums">500+</b>
                <span className="font-bold text-[#2B2B2B] uppercase tracking-wider text-[10.5px]">International</span>
              </div>
              <span className="h-3.5 w-px bg-[#EAD3BD]" />
              <div className="flex items-baseline gap-1.5">
                <b className="font-display font-extrabold text-xl text-[#FF8000] tabular-nums">100+</b>
                <span className="font-bold text-[#2B2B2B] uppercase tracking-wider text-[10.5px]">Domestic</span>
              </div>
              <span className="h-3.5 w-px bg-[#EAD3BD]" />
              <div className="flex items-baseline gap-1.5">
                <b className="font-display font-extrabold text-xl text-[#FF8000] tabular-nums">1000+</b>
                <span className="font-bold text-[#2B2B2B] uppercase tracking-wider text-[10.5px]">Trusted Hotels</span>
              </div>
            </div>
          </div>

          {/* Budget Filter Chips & Arrows */}
          <div className="flex items-center justify-between gap-3 flex-wrap mb-4">
            <div className="flex flex-wrap gap-1.5">
              {BUDGET_CHIPS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  aria-pressed={selectedBudget === b.id}
                  onClick={() => setSelectedBudget(b.id)}
                  className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold border transition-colors cursor-pointer ${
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
              <Link to="/packages" className="hidden sm:inline text-xs font-bold text-[#E46F00] hover:underline mr-2">
                View all packages →
              </Link>
              <button
                type="button"
                aria-label="Previous itineraries"
                onClick={() => scrollRail(itrRailRef, -1)}
                className="arw"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next itineraries"
                onClick={() => scrollRail(itrRailRef, 1)}
                className="arw"
              >
                ›
              </button>
            </div>
          </div>

          {filteredItineraries.length === 0 ? (
            <div className="rounded-2xl border border-[#EFE4D7] bg-[#FFF8F0] p-7 text-center space-y-3">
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
              <p className="mt-1.5 text-[11px] text-[#6B6F78]">
                * Representative starting prices &amp; seasonal offers (demo catalog) — live fares confirmed on request.
              </p>
            </>
          )}
        </div>
      </section>

      {/* WHY TRAVEL WITH ASAP HOLIDAYS? */}
      <section className="py-9 lg:py-11 bg-gradient-to-b from-white via-[#FFF8F0] to-white">
        <div className="wrap">
          <div className="text-center mb-6">
            <span className="asap-kick">The ASAP promise</span>
            <h2 className="asap-stl">
              Why travel with <em>ASAP Holidays?</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                num: '01',
                kicker: 'Your trip, your way',
                stat: '100% Customised',
                text: 'Itineraries built around your exact dates, flights, and budget.',
                image: DESTINATIONS[0].image,
              },
              {
                num: '02',
                kicker: 'Always a call away',
                stat: '24x7 Support',
                text: 'Dedicated specialist before you fly and throughout your trip.',
                image: DESTINATIONS[1].image,
              },
              {
                num: '03',
                kicker: 'More holiday, less spend',
                stat: 'Lowest Quotes',
                text: 'Direct airline & partner hotel contracts with zero hidden fees.',
                image: DESTINATIONS[3].image,
              },
              {
                num: '04',
                kicker: 'Paperwork, sorted',
                stat: 'Visa Desk',
                text: 'Guided filing & document checks for every international trip.',
                image: DESTINATIONS[5].image,
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-xl bg-white border border-[#F0E2D0] shadow-[0_10px_24px_-18px_rgba(90,45,10,0.4)] overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <DestinationVisual src={item.image} alt={item.kicker} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-[11px] font-extrabold text-[#FFB066] uppercase tracking-wider">
                    {item.kicker}
                  </span>
                  <span className="absolute top-2 right-3 font-display font-bold text-2xl text-white/45">
                    {item.num}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <b className="font-display font-bold text-xl text-[#2B2B2B]">{item.stat}</b>
                  <span className="mt-1 text-xs text-[#6B6F78] leading-relaxed flex-1">
                    {item.text}
                  </span>
                  <span className="mt-3 h-0.5 w-8 rounded-full bg-[#FF8000]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section
        id="reviews"
        className="py-10 lg:py-11 text-white"
        style={{
          background:
            'radial-gradient(60% 70% at 0% 0%, rgba(255,128,0,0.22), rgba(255,128,0,0) 60%), linear-gradient(180deg, #221C17, #15110E)',
        }}
      >
        <div className="wrap">
          <div className="text-center mb-6">
            <span className="block font-bold text-[11px] tracking-[0.22em] uppercase text-[#E7C27A]">
              Straight from our travellers
            </span>
            <h2 className="mt-1 font-display font-bold text-[26px] sm:text-[32px] leading-tight text-white">
              Loved by travellers, rated <em className="italic text-[#FF8000]">4.7 on Google</em>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-5 items-stretch">
            {/* Award & Google Rating Summary Card */}
            <div className="rounded-2xl p-5 bg-white/5 border border-[#E7C27A]/35 backdrop-blur-md flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-extrabold tracking-[0.18em] uppercase text-[#FFD76A]">
                  Recognised Excellence
                </span>
                <h3 className="mt-1 font-display font-semibold text-xl leading-tight text-white">
                  Best Tour &amp; Travel Agency in <em className="italic text-[#FFB066]">Delhi</em>
                </h3>

                <div className="mt-4 rounded-xl bg-white text-[#2B2B2B] p-3.5">
                  <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#6B6F78]">
                    Google Verified Rating
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <b className="font-display font-bold text-4xl leading-none">4.7</b>
                    <div>
                      <div className="text-[#FBBC04] tracking-widest text-xs">★★★★★</div>
                      <small className="text-[11px] font-semibold text-[#7A6E62]">382 verified reviews</small>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-3.5">
                  {['Custom itineraries', '24x7 WhatsApp', 'Fast visas', 'Verified hotels'].map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/10 text-[#FFD3A1] px-2.5 py-0.5 text-[10.5px] font-bold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-col gap-2">
                <a
                  href="https://maps.google.com/?cid=17896696180053332744"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-gradient-to-r from-[#FF9A2E] to-[#E86A00] py-2 text-center text-xs font-extrabold text-white hover:brightness-105"
                >
                  Read all Google reviews →
                </a>
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Bali', 'Talk to Our Team')}
                  className="rounded-full border border-white/30 py-2 text-center text-xs font-bold text-white hover:bg-white/10 cursor-pointer"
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
                    className="rounded-2xl bg-white text-[#21242C] p-5 flex flex-col justify-between shadow-xl min-w-[270px]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="text-[#FBBC04] tracking-widest text-xs">★★★★★</span>
                        <span className="rounded-full bg-[#FFF1E3] text-[#E46F00] px-2.5 py-0.5 text-[10.5px] font-bold">
                          {r.tripTag}
                        </span>
                      </div>
                      <p className="text-[13px] leading-relaxed text-[#383C45]">“{r.quote}”</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#EFE4D7] flex items-center gap-2.5">
                      <span
                        className="h-8 w-8 rounded-full text-white font-extrabold text-xs grid place-items-center shrink-0"
                        style={{ backgroundColor: r.avatarColor }}
                      >
                        {r.initial}
                      </span>
                      <div>
                        <div className="text-xs font-extrabold text-[#2B2B2B]">{r.author}</div>
                        <div className="text-[10.5px] text-[#6B6F78]">Verified Google Review · {r.timeAgo}</div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="flex items-center justify-between gap-2 mt-3">
                <span className="text-[11px] text-white/60">
                  * Representative customer review excerpts (demo display)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous reviews"
                    onClick={() => scrollRail(grevRailRef, -1)}
                    className="h-8 w-8 rounded-full border border-white/30 bg-white/10 text-white grid place-items-center hover:bg-[#FF8000] hover:border-[#FF8000] cursor-pointer"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label="Next reviews"
                    onClick={() => scrollRail(grevRailRef, 1)}
                    className="h-8 w-8 rounded-full border border-white/30 bg-white/10 text-white grid place-items-center hover:bg-[#FF8000] hover:border-[#FF8000] cursor-pointer"
                  >
                    ›
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERNATIONAL DESTINATIONS */}
      <section className="py-9 lg:py-11 bg-gradient-to-b from-white to-[#FFFBF6]" id="destinations">
        <div className="wrap">
          <div className="flex items-end justify-between gap-4 flex-wrap mb-3">
            <div>
              <span className="asap-kick">Go global</span>
              <h2 className="asap-stl">
                International <em>destinations</em>
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <Link to="/international-tour-packages" className="hidden sm:inline text-xs font-bold text-[#E46F00] hover:underline mr-2">
                View all →
              </Link>
              <button type="button" onClick={() => scrollRail(intRailRef, -1)} className="arw" aria-label="Previous">
                ‹
              </button>
              <button type="button" onClick={() => scrollRail(intRailRef, 1)} className="arw" aria-label="Next">
                ›
              </button>
            </div>
          </div>

          <div ref={intRailRef} className="rail asap-drail py-2 px-0.5">
            {internationalDests.map((d, idx) => (
              <Link
                key={d.slug}
                to={`/${d.slug}-tour-packages`}
                className="relative flex flex-col bg-white rounded-lg p-2 pb-0 text-[#2B2B2B] shadow-[0_12px_26px_-18px_rgba(60,30,6,0.45),0_1px_4px_rgba(60,30,6,0.08)] hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="relative aspect-[4/3.6] rounded-[4px] overflow-hidden">
                  <DestinationVisual src={d.image} alt={d.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 right-2 flex items-start justify-between">
                    <span className="bg-white/95 text-[#C25E00] text-[9px] font-extrabold tracking-[0.12em] uppercase px-2 py-0.5 rounded-[3px]">
                      International
                    </span>
                    <span className="grid place-items-center w-8 h-8 bg-[#FFF8F0] border border-dashed border-[#FFB066] text-[#E46F00] font-display italic font-bold text-xs rotate-6">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>
                <div className="py-2.5 px-1">
                  <small className="block text-[9px] font-bold tracking-[0.12em] uppercase text-[#B8893B] truncate">
                    {d.tagline}
                  </small>
                  <b className="block mt-0.5 font-display italic font-semibold text-xl leading-none text-[#2B2B2B]">
                    {d.name}
                  </b>
                  <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-dashed border-[#E8D6C0]">
                    <span className="font-extrabold text-xs sm:text-[13px] text-[#2B2B2B] tabular-nums">
                      <em className="not-italic text-[9.5px] font-bold uppercase text-[#9A8E80] mr-1">from</em>
                      {formatINR(d.startingPrice)}
                    </span>
                    <span className="h-6 w-6 rounded-full bg-[#FFF1E3] text-[#E46F00] grid place-items-center text-xs font-extrabold">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* INDIA & NEIGHBOURING DESTINATIONS */}
      <section
        className="py-9 lg:py-11 border-y border-[#F3D9B9]"
        style={{
          background:
            'radial-gradient(60% 80% at 100% 0%, rgba(255,176,102,0.22), rgba(255,176,102,0) 60%), linear-gradient(180deg, #FFF3E4 0%, #FDEBD6 100%)',
        }}
      >
        <div className="wrap">
          <div className="flex items-end justify-between gap-4 flex-wrap mb-3">
            <div>
              <span className="asap-kick">Closer to home</span>
              <h2 className="asap-stl">
                India &amp; <em>neighbours</em>
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <Link to="/india-tour-packages" className="hidden sm:inline text-xs font-bold text-[#C25E00] hover:underline mr-2">
                View all →
              </Link>
              <button type="button" onClick={() => scrollRail(indRailRef, -1)} className="arw" aria-label="Previous">
                ‹
              </button>
              <button type="button" onClick={() => scrollRail(indRailRef, 1)} className="arw" aria-label="Next">
                ›
              </button>
            </div>
          </div>

          <div ref={indRailRef} className="rail asap-drail py-2 px-0.5">
            {domesticDests.map((d, idx) => (
              <Link
                key={d.slug}
                to={`/${d.slug}-tour-packages`}
                className="relative flex flex-col bg-[#FFFDF9] rounded-lg p-2 pb-0 text-[#2B2B2B] shadow-[0_12px_26px_-18px_rgba(60,30,6,0.45),0_1px_4px_rgba(60,30,6,0.08)] hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="relative aspect-[4/3.6] rounded-[4px] overflow-hidden">
                  <DestinationVisual src={d.image} alt={d.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 right-2 flex items-start justify-between">
                    <span className="bg-white/95 text-[#C25E00] text-[9px] font-extrabold tracking-[0.12em] uppercase px-2 py-0.5 rounded-[3px]">
                      India
                    </span>
                    <span className="grid place-items-center w-8 h-8 bg-[#FFF8F0] border border-dashed border-[#FFB066] text-[#E46F00] font-display italic font-bold text-xs rotate-6">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>
                <div className="py-2.5 px-1">
                  <small className="block text-[9px] font-bold tracking-[0.12em] uppercase text-[#B8893B] truncate">
                    {d.tagline}
                  </small>
                  <b className="block mt-0.5 font-display italic font-semibold text-xl leading-none text-[#2B2B2B]">
                    {d.name}
                  </b>
                  <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-dashed border-[#E8D6C0]">
                    <span className="font-extrabold text-xs sm:text-[13px] text-[#2B2B2B] tabular-nums">
                      <em className="not-italic text-[9.5px] font-bold uppercase text-[#9A8E80] mr-1">from</em>
                      {formatINR(d.startingPrice)}
                    </span>
                    <span className="h-6 w-6 rounded-full bg-[#FFF1E3] text-[#E46F00] grid place-items-center text-xs font-extrabold">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOLIDAYS BY DURATION */}
      <section className="py-9 lg:py-11 bg-white">
        <div className="wrap grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-6 items-start">
          <div>
            <span className="asap-kick">However long you have</span>
            <h2 className="asap-stl">
              Holidays by <em>duration</em>
            </h2>
            <p className="mt-1.5 text-xs sm:text-[13px] text-[#6B6F78]">
              Pick the holiday length that matches your leave calendar.
            </p>

            <div className="mt-4 flex lg:flex-col gap-2" role="tablist">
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
                  className={`flex-1 text-left rounded-xl border p-3 transition-all cursor-pointer ${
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
              className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#E46F00] hover:underline"
            >
              Not sure how long? Ask an expert →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {DURATION_BENTO[durationTab].map((name) => {
              const dest = DESTINATIONS.find((d) => d.name.toLowerCase() === name.toLowerCase());
              if (!dest) return null;
              return (
                <Link
                  key={dest.slug}
                  to={`/${dest.slug}-tour-packages`}
                  className="group relative h-[165px] sm:h-[185px] rounded-xl overflow-hidden text-white block shadow-sm"
                >
                  <DestinationVisual
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/20" />
                  <span className="absolute top-2.5 left-2.5 rounded-md bg-white/90 text-[#2B2B2B] px-2 py-0.5 text-[9.5px] font-extrabold uppercase">
                    {durationTab === 's' ? '3–5 days' : durationTab === 'm' ? '6–9 days' : '10+ days'}
                  </span>
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <small className="block text-[9.5px] font-bold text-[#FFB066] uppercase tracking-wider truncate">
                      {dest.kicker}
                    </small>
                    <b className="block font-display font-bold text-xl leading-tight text-white">{dest.name}</b>
                    <div className="mt-0.5 flex items-center justify-between text-[11.5px] font-bold text-white/90">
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

      {/* TRAVELLER STORIES */}
      <section className="py-9 lg:py-11 bg-[#0E0E0E] text-white">
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div>
              <span className="asap-kick text-[#FFB066]">Real holiday memories</span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Stories of our <em className="italic text-[#FF8000]">travellers</em> ♥
              </h2>
            </div>

            <div className="flex items-center gap-2.5 text-xs">
              <div className="rounded-lg bg-white/10 border border-white/15 px-3 py-1">
                <b className="text-white">Google</b> <span className="text-[#FBBC04]">★★★★★</span> <b>4.7</b>
              </div>
              <div className="rounded-lg bg-white/10 border border-white/15 px-3 py-1">
                <b className="text-white">Facebook</b> <span className="text-[#FBBC04]">★★★★★</span> <b>4.9</b>
              </div>
              <div className="hidden sm:flex gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollRail(stRailRef, -1)}
                  className="h-8 w-8 rounded-full border border-white/25 grid place-items-center hover:bg-[#FF8000] cursor-pointer"
                  aria-label="Previous stories"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail(stRailRef, 1)}
                  className="h-8 w-8 rounded-full border border-white/25 grid place-items-center hover:bg-[#FF8000] cursor-pointer"
                  aria-label="Next stories"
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
                className="group relative aspect-[3/3.8] rounded-t-[64px] rounded-b-[12px] overflow-hidden block border border-white/15"
              >
                <DestinationVisual
                  src={story.image}
                  alt={story.trip}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="inline-block rounded bg-[#FF8000] px-2 py-0.5 text-[9.5px] font-extrabold text-white">
                    {story.location}
                  </span>
                  <div className="mt-1 font-display font-bold text-base text-white leading-tight">{story.trip}</div>
                  <div className="text-[11px] text-white/80 mt-0.5">{story.name} · {story.caption}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ADVENTURE HOLIDAYS */}
      <section className="py-9 lg:py-11 bg-[#FFFBF6]">
        <div className="wrap">
          <div className="flex items-end justify-between gap-4 flex-wrap mb-3">
            <div>
              <span className="asap-kick">For the bold</span>
              <h2 className="asap-stl">
                Adventures worth <em>chasing</em>
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => scrollRail(advRailRef, -1)} className="arw" aria-label="Previous">
                ‹
              </button>
              <button type="button" onClick={() => scrollRail(advRailRef, 1)} className="arw" aria-label="Next">
                ›
              </button>
            </div>
          </div>

          <div ref={advRailRef} className="rail asap-drail py-2 px-0.5">
            {adventureDests.map((d, idx) => (
              <Link
                key={d.slug}
                to={`/${d.slug}-tour-packages`}
                className="relative flex flex-col bg-white rounded-lg p-2 pb-0 text-[#2B2B2B] shadow-[0_12px_26px_-18px_rgba(60,30,6,0.45),0_1px_4px_rgba(60,30,6,0.08)] hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="relative aspect-[4/3.6] rounded-[4px] overflow-hidden">
                  <DestinationVisual src={d.image} alt={d.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 right-2 flex items-start justify-between">
                    <span className="bg-white/95 text-[#C25E00] text-[9px] font-extrabold tracking-[0.12em] uppercase px-2 py-0.5 rounded-[3px]">
                      {d.region === 'Domestic' ? 'India' : 'Adventure'}
                    </span>
                    <span className="grid place-items-center w-8 h-8 bg-[#FFF8F0] border border-dashed border-[#FFB066] text-[#E46F00] font-display italic font-bold text-xs rotate-6">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>
                <div className="py-2.5 px-1">
                  <small className="block text-[9px] font-bold tracking-[0.12em] uppercase text-[#B8893B] truncate">
                    {d.tagline}
                  </small>
                  <b className="block mt-0.5 font-display italic font-semibold text-xl leading-none text-[#2B2B2B]">
                    {d.name}
                  </b>
                  <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-dashed border-[#E8D6C0]">
                    <span className="font-extrabold text-xs sm:text-[13px] text-[#2B2B2B] tabular-nums">
                      <em className="not-italic text-[9.5px] font-bold uppercase text-[#9A8E80] mr-1">from</em>
                      {formatINR(d.startingPrice)}
                    </span>
                    <span className="h-6 w-6 rounded-full bg-[#FFF1E3] text-[#E46F00] grid place-items-center text-xs font-extrabold">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TALK TO AN EXPERT & GET YOUR FREE QUOTE FORM */}
      <section className="py-10 lg:py-11" id="quote">
        <div className="wrap grid grid-cols-1 lg:grid-cols-2 rounded-2xl overflow-hidden shadow-[0_22px_50px_-24px_rgba(30,20,10,0.4)] border border-[#EFE4D7]">
          {/* Left Dark Expert Consultation Panel */}
          <div className="relative bg-[#1E1915] text-white p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
            <DestinationVisual
              src={DESTINATIONS[1].image}
              alt="ASAP Travel Specialist"
              className="absolute inset-0 w-full h-full object-cover opacity-25"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(155deg, rgba(22,17,13,0.92), rgba(42,31,20,0.86))' }}
            />

            <div className="relative z-10 space-y-4">
              <span className="inline-block rounded-full bg-[#FF8000] px-3 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider text-white">
                Up to 15% OFF today
              </span>
              <h2 className="font-display font-bold text-3xl leading-tight text-white">
                Talk to an expert to <em className="italic text-[#FFB066]">plan a trip!</em>
              </h2>
              <p className="text-xs sm:text-sm text-[#E2D6CB] max-w-md">
                Tell us a little about your trip. A dedicated travel expert builds your itinerary and sends the best price quote.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {[
                  { b: 'Custom itinerary', s: 'Built around your dates & pace' },
                  { b: 'Best price quote', s: 'No hidden charges' },
                  { b: 'Quick callback', s: 'Usually within a few hours' },
                  { b: '24/7 support', s: 'Before you fly & on the trip' },
                ].map((item) => (
                  <li key={item.b} className="rounded-lg bg-white/10 border border-white/10 p-2.5">
                    <b className="block text-white text-[13px]">{item.b}</b>
                    <span className="text-[#D4C7B9] text-[11px]">{item.s}</span>
                  </li>
                ))}
              </ul>

              <ol className="grid grid-cols-3 gap-2 text-center text-xs">
                <li className="rounded-lg bg-black/30 p-2 border border-white/10">
                  <b className="block text-[#FFB066]">1. Share brief</b>
                  <small className="text-white/70 text-[10.5px]">2 minutes</small>
                </li>
                <li className="rounded-lg bg-black/30 p-2 border border-white/10">
                  <b className="block text-[#FFB066]">2. Expert calls</b>
                  <small className="text-white/70 text-[10.5px]">Within hours</small>
                </li>
                <li className="rounded-lg bg-black/30 p-2 border border-white/10">
                  <b className="block text-[#FFB066]">3. Get quote</b>
                  <small className="text-white/70 text-[10.5px]">Free of cost</small>
                </li>
              </ol>
            </div>

            <div className="relative z-10 mt-6 pt-4 border-t border-white/15 space-y-2.5">
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="tel:+911140014001"
                  className="flex-1 min-w-[150px] rounded-lg bg-white/10 border border-white/20 px-3.5 py-2 hover:bg-white/20 transition tabular-nums"
                >
                  <small className="block text-[9.5px] uppercase tracking-wider text-[#FFB066]">Call us</small>
                  <b className="text-sm text-white">+91-11-40014001</b>
                </a>
                <a
                  href="https://wa.me/919205129996?text=Hi%20I%20am%20looking%20for%20tour%20package"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[150px] rounded-lg bg-[#25D366]/20 border border-[#25D366]/50 px-3.5 py-2 hover:bg-[#25D366]/30 transition tabular-nums"
                >
                  <small className="block text-[9.5px] uppercase tracking-wider text-[#5EE88E]">WhatsApp</small>
                  <b className="text-sm text-white">+91-9205129996</b>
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
          <form onSubmit={handleQuoteSubmit} noValidate className="bg-white p-6 sm:p-7 space-y-3.5">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-2xl text-[#2B2B2B]">Get your free quote</h3>
                <small className="text-xs font-semibold text-[#6B6F78]">No obligation</small>
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-[#F3ECE3] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#FF9A2E] to-[#E46F00] transition-all duration-300"
                  style={{ width: `${qProgress}%` }}
                />
              </div>
            </div>

            {qStatus.type === 'success' ? (
              <div className="rounded-xl bg-[#FFF8F0] border border-[#F2E2D2] p-6 text-center space-y-3">
                <div className="mx-auto h-10 w-10 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center font-bold">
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
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                    {qStatus.msg}
                  </div>
                )}

                {/* 1. Where & When */}
                <fieldset className="space-y-2">
                  <legend className="text-[11px] font-extrabold uppercase tracking-wider text-[#2B2B2B] flex items-center gap-1.5 mb-1">
                    <span className="h-4 w-4 rounded-full bg-[#FFF1E3] text-[#E46F00] grid place-items-center text-[10px]">
                      1
                    </span>
                    Where &amp; when
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={qDest}
                      onChange={(e) => setQDest(e.target.value)}
                      placeholder="Destination (e.g. Bali, Kashmir)"
                      className="h-11 rounded-lg border border-[#E9E6E2] px-3 text-sm outline-none focus:border-[#FF8000]"
                    />
                    <input
                      type="text"
                      value={qFrom}
                      onChange={(e) => setQFrom(e.target.value)}
                      placeholder="Departure city (e.g. Delhi)"
                      className="h-11 rounded-lg border border-[#E9E6E2] px-3 text-sm outline-none focus:border-[#FF8000]"
                    />
                    <select
                      value={qMonth}
                      onChange={(e) => setQMonth(e.target.value)}
                      className="h-11 rounded-lg border border-[#E9E6E2] px-3 text-sm bg-white outline-none focus:border-[#FF8000]"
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
                      className="h-11 rounded-lg border border-[#E9E6E2] px-3 text-sm bg-white outline-none focus:border-[#FF8000]"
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
                <fieldset className="space-y-2">
                  <legend className="text-[11px] font-extrabold uppercase tracking-wider text-[#2B2B2B] flex items-center gap-1.5 mb-1">
                    <span className="h-4 w-4 rounded-full bg-[#FFF1E3] text-[#E46F00] grid place-items-center text-[10px]">
                      2
                    </span>
                    Who's travelling
                  </legend>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="h-11 rounded-lg border border-[#E9E6E2] px-3 flex items-center justify-between text-xs">
                      <b>Adults (12+)</b>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => setQAdults((a) => Math.max(1, a - 1))} className="h-6 w-6 rounded-full border cursor-pointer">−</button>
                        <span className="font-bold tabular-nums">{qAdults}</span>
                        <button type="button" onClick={() => setQAdults((a) => Math.min(20, a + 1))} className="h-6 w-6 rounded-full border cursor-pointer">+</button>
                      </div>
                    </div>
                    <div className="h-11 rounded-lg border border-[#E9E6E2] px-3 flex items-center justify-between text-xs">
                      <b>Children</b>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => setQKids((k) => Math.max(0, k - 1))} className="h-6 w-6 rounded-full border cursor-pointer">−</button>
                        <span className="font-bold tabular-nums">{qKids}</span>
                        <button type="button" onClick={() => setQKids((k) => Math.min(10, k + 1))} className="h-6 w-6 rounded-full border cursor-pointer">+</button>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['Honeymoon', 'Family', 'Friends', 'Solo', 'Group / Corporate'].map((occ) => (
                      <button
                        key={occ}
                        type="button"
                        onClick={() => setQOccasion(occ)}
                        className={`rounded-full px-3 py-1 text-[11.5px] font-bold border cursor-pointer ${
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
                <fieldset className="space-y-1.5">
                  <legend className="text-[11px] font-extrabold uppercase tracking-wider text-[#2B2B2B] flex items-center gap-1.5 mb-1">
                    <span className="h-4 w-4 rounded-full bg-[#FFF1E3] text-[#E46F00] grid place-items-center text-[10px]">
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
                        className={`rounded-full px-2.5 py-1 text-[11.5px] font-bold border cursor-pointer ${
                          qBudget === b
                            ? 'bg-[#FFF1E3] text-[#E46F00] border-[#FF8000]'
                            : 'border-[#E9E6E2] text-[#6B6F78]'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {['3 Star', '4 Star', '5 Star / Luxury'].map((h) => (
                      <button
                        key={h}
                        type="button"
                        onClick={() => setQHotel(h)}
                        className={`rounded-full px-2.5 py-1 text-[11.5px] font-bold border cursor-pointer ${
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
                <fieldset className="space-y-2">
                  <legend className="text-[11px] font-extrabold uppercase tracking-wider text-[#2B2B2B] flex items-center gap-1.5 mb-1">
                    <span className="h-4 w-4 rounded-full bg-[#FFF1E3] text-[#E46F00] grid place-items-center text-[10px]">
                      4
                    </span>
                    Your details
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      value={qName}
                      onChange={(e) => setQName(e.target.value)}
                      placeholder="Full name *"
                      className="h-11 rounded-lg border border-[#E9E6E2] px-3 text-sm outline-none focus:border-[#FF8000]"
                    />
                    <input
                      type="tel"
                      required
                      value={qPhone}
                      onChange={(e) => setQPhone(e.target.value)}
                      placeholder="+91 98765 43210 *"
                      className="h-11 rounded-lg border border-[#E9E6E2] px-3 text-sm outline-none focus:border-[#FF8000]"
                    />
                  </div>
                  <input
                    type="email"
                    value={qEmail}
                    onChange={(e) => setQEmail(e.target.value)}
                    placeholder="Email (optional)"
                    className="w-full h-11 rounded-lg border border-[#E9E6E2] px-3 text-sm outline-none focus:border-[#FF8000]"
                  />
                  <textarea
                    rows={2}
                    value={qNotes}
                    onChange={(e) => setQNotes(e.target.value)}
                    placeholder="Special occasion, food preferences, places you must see..."
                    className="w-full rounded-lg border border-[#E9E6E2] px-3 py-2 text-sm outline-none focus:border-[#FF8000]"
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
                  className="w-full h-12 rounded-xl bg-gradient-to-r from-[#FF9A2E] via-[#FF8000] to-[#E56F00] text-white font-extrabold text-[15px] shadow-[0_12px_24px_-12px_#FF8000] flex items-center justify-between px-5 cursor-pointer hover:brightness-105 disabled:opacity-60"
                >
                  <span>{qStatus.type === 'loading' ? 'Sending...' : 'Get my free quote'}</span>
                  <span className="h-8 w-8 rounded-lg bg-white/20 grid place-items-center text-sm">→</span>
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

      {/* ABOUT ASAP HOLIDAYS */}
      <section className="wrap py-8 text-center">
        <small className="block font-bold text-[11px] tracking-[0.12em] uppercase text-[#6B6F78]">
          About ASAP Holidays
        </small>
        <p className="mt-2 mx-auto max-w-[780px] font-semibold text-base sm:text-lg leading-relaxed text-[#4A4D55]">
          At AsapHolidays.com, we turn your travel dreams into reality with our wide range of{' '}
          <b className="text-[#E46F00]">domestic and international tour packages</b>, flight bookings, customised
          itineraries and all-inclusive holidays.
        </p>
      </section>

      {/* INDUSTRY PARTNERS */}
      <section className="bg-[#0E0E0E] text-white py-7 mt-2 overflow-hidden">
        <h2 className="text-center font-display font-semibold text-lg tracking-wider mb-4">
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
                className="inline-flex items-center justify-center rounded-lg bg-white text-[#21242C] font-extrabold text-xs tracking-wide px-5 py-2 whitespace-nowrap"
              >
                {partner}
              </span>
            ))}
          </div>
          <div className="asap-ptr" aria-hidden="true">
            {PARTNERS.map((partner) => (
              <span
                key={`p2-${partner}`}
                className="inline-flex items-center justify-center rounded-lg bg-white text-[#21242C] font-extrabold text-xs tracking-wide px-5 py-2 whitespace-nowrap"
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
