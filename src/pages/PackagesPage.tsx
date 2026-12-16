import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  DESTINATIONS,
  GENERAL_FAQS,
  PACKAGES,
  RegionType,
  TravelStyle,
  formatINR,
} from '../data/travelData';
import { PackageCard } from '../components/PackageCard';
import { DestinationVisual } from '../components/DestinationVisual';
import { NotFoundPage } from './InfoPages';

export type PackagesPresetMode =
  | 'all'
  | 'international'
  | 'india'
  | 'honeymoon'
  | 'luxury'
  | 'weekend'
  | 'destination';

interface PackagesPageProps {
  mode?: PackagesPresetMode;
  onOpenInquiry?: (destination?: string, title?: string) => void;
}

type SortMode = 'recommended' | 'price-asc' | 'price-desc' | 'duration-asc';

const TRAVEL_STYLES: Array<{ value: TravelStyle; label: string }> = [
  { value: 'COUPLE', label: 'Couple / Honeymoon' },
  { value: 'FAMILY', label: 'Family' },
  { value: 'FRIENDS', label: 'Friends' },
  { value: 'SENIORS', label: 'Seniors' },
  { value: 'SOLO', label: 'Solo' },
];

export function PackagesPage({ mode = 'all', onOpenInquiry }: PackagesPageProps) {
  const { destTourSlug } = useParams<{ destTourSlug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Resolve destination slug when route is /:destTourSlug (e.g. /bali-tour-packages)
  const resolvedDestSlug = useMemo(() => {
    if (mode !== 'destination' || !destTourSlug) return null;
    if (!destTourSlug.endsWith('-tour-packages')) return '__INVALID__';
    const raw = destTourSlug.slice(0, -'-tour-packages'.length);
    const match = DESTINATIONS.find((d) => d.slug === raw);
    return match ? match.slug : '__INVALID__';
  }, [mode, destTourSlug]);

  if (mode === 'destination' && resolvedDestSlug === '__INVALID__') {
    return <NotFoundPage />;
  }

  const activeDest = resolvedDestSlug
    ? DESTINATIONS.find((d) => d.slug === resolvedDestSlug) || null
    : null;

  const query = searchParams.get('q') || '';
  const paramRegion = (searchParams.get('region') as RegionType | 'All') || 'All';
  const paramStyle = ((searchParams.get('style') || searchParams.get('who')) as TravelStyle | 'All') || 'All';
  const duration = searchParams.get('duration') || '';
  const maxBudget = Number(searchParams.get('budget') || 300000);
  const sort = (searchParams.get('sort') as SortMode) || 'recommended';

  const effectiveRegion: RegionType | 'All' =
    mode === 'international'
      ? 'International'
      : mode === 'india'
      ? 'Domestic'
      : paramRegion;

  const effectiveStyle: TravelStyle | 'All' =
    mode === 'honeymoon' && paramStyle === 'All' ? 'COUPLE' : paramStyle;

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (key === 'style') next.delete('who');
    if (!value || value === 'All' || (key === 'budget' && value === '300000')) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filteredPackages = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PACKAGES.filter((pkg) => {
      if (activeDest && pkg.destinationSlug !== activeDest.slug) return false;
      if (mode === 'luxury' && !pkg.isLuxury && pkg.startingPrice < 140000) return false;
      if (mode === 'weekend' && !pkg.isWeekend && pkg.nights > 5) return false;
      if (q) {
        const matchesText =
          pkg.title.toLowerCase().includes(q) ||
          pkg.destinationName.toLowerCase().includes(q) ||
          pkg.cities.some((c) => c.toLowerCase().includes(q)) ||
          pkg.summary.toLowerCase().includes(q);
        if (!matchesText) return false;
      }
      if (effectiveRegion !== 'All' && pkg.region !== effectiveRegion) return false;
      if (effectiveStyle !== 'All' && !pkg.styles.includes(effectiveStyle)) return false;
      if (duration === '3-5' && (pkg.nights < 3 || pkg.nights > 5)) return false;
      if (duration === '6-9' && (pkg.nights < 6 || pkg.nights > 9)) return false;
      if (duration === '10+' && pkg.nights < 10) return false;
      if (pkg.startingPrice > maxBudget) return false;
      return true;
    });

    if (sort === 'price-asc') return [...list].sort((a, b) => a.startingPrice - b.startingPrice);
    if (sort === 'price-desc') return [...list].sort((a, b) => b.startingPrice - a.startingPrice);
    if (sort === 'duration-asc') return [...list].sort((a, b) => a.nights - b.nights);
    return list;
  }, [activeDest, mode, query, effectiveRegion, effectiveStyle, duration, maxBudget, sort]);

  // Featured ASAP Hit Pick for banner aside
  const hitPickPkg = useMemo(() => {
    if (activeDest) {
      return PACKAGES.find((p) => p.destinationSlug === activeDest.slug) || PACKAGES[0];
    }
    if (mode === 'india') return PACKAGES.find((p) => p.region === 'Domestic') || PACKAGES[0];
    if (mode === 'honeymoon') return PACKAGES.find((p) => p.who === 'COUPLE') || PACKAGES[0];
    if (mode === 'luxury') return PACKAGES.find((p) => p.isLuxury) || PACKAGES[0];
    if (mode === 'weekend') return PACKAGES.find((p) => p.isWeekend) || PACKAGES[0];
    return PACKAGES[0];
  }, [activeDest, mode]);

  const sameRegionPackages = useMemo(() => {
    if (!activeDest) return [];
    return PACKAGES.filter((p) => p.region === activeDest.region && p.destinationSlug !== activeDest.slug).slice(0, 4);
  }, [activeDest]);

  const pageHero = useMemo(() => {
    if (activeDest) {
      return {
        kicker: `${activeDest.region} · ${activeDest.kicker}`,
        title: `${activeDest.name} Tour Packages`,
        subtitle: activeDest.description,
        bgImage: activeDest.image,
      };
    }
    if (mode === 'international') {
      return {
        kicker: 'Worldwide Curated Tours',
        title: 'International Tour Packages',
        subtitle:
          'Customisable international holidays across Bali, Maldives, Dubai, Thailand, Singapore, Vietnam, Japan, and Europe with flights, private transfers, and visa assistance.',
        bgImage: DESTINATIONS[0].image,
      };
    }
    if (mode === 'india') {
      return {
        kicker: 'Domestic Escapes',
        title: 'India Tour Packages',
        subtitle:
          'Handcrafted itineraries from Kashmir houseboats and Ladakh mountain passes to Kerala backwaters, Goa beaches, and Andaman islands.',
        bgImage: DESTINATIONS.find((d) => d.slug === 'kashmir')?.image || DESTINATIONS[0].image,
      };
    }
    if (mode === 'honeymoon') {
      return {
        kicker: 'Romantic & Couple Getaways',
        title: 'Honeymoon Tour Packages',
        subtitle:
          'Overwater bungalows in Maldives, Ubud private pool villas in Bali, and candlelit houseboats in Kashmir & Kerala crafted for newlyweds.',
        bgImage: DESTINATIONS.find((d) => d.slug === 'maldives')?.image || DESTINATIONS[0].image,
      };
    }
    if (mode === 'luxury') {
      return {
        kicker: '5-Star & Private Villa Collection',
        title: 'Luxury Holiday Packages',
        subtitle:
          'All-inclusive seaplane water villas in Maldives, private chauffeur-driven Swiss & Italian escapes, and bespoke 5-star journeys crafted by senior specialists.',
        bgImage: DESTINATIONS.find((d) => d.slug === 'maldives')?.image || DESTINATIONS[0].image,
      };
    }
    if (mode === 'weekend') {
      return {
        kicker: 'Short 3 to 5 Night Breaks',
        title: 'Weekend & Express Getaways',
        subtitle:
          'Quick international and domestic escapes across Goa, Dubai, Baku, Nepal, Kashmir, and Himachal—built around long weekends with effortless transfers.',
        bgImage: DESTINATIONS.find((d) => d.slug === 'goa')?.image || DESTINATIONS[0].image,
      };
    }
    return {
      kicker: 'Tailored Holidays · Since 2016',
      title: 'Customisable Holiday Packages',
      subtitle:
        'Filter domestic and international itineraries by travel style, duration, and budget—or tailor every hotel and transfer from scratch with an ASAP specialist.',
      bgImage: DESTINATIONS[0].image,
    };
  }, [activeDest, mode]);

  const bannerStartingPrice = activeDest
    ? activeDest.startingPrice
    : filteredPackages.length > 0
    ? Math.min(...filteredPackages.map((p) => p.startingPrice))
    : 18999;

  return (
    <div className="bg-[#FFFDFB] min-h-screen pb-16">
      {/* Dark Textured Banner (.bh) */}
      <section className="relative bg-[#1E1915] text-white overflow-hidden">
        <DestinationVisual
          src={pageHero.bgImage}
          alt={pageHero.title}
          className="absolute inset-0 w-full h-full object-cover opacity-25"
          eager
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(24,18,14,0.96) 0%, rgba(30,25,21,0.88) 55%, rgba(30,25,21,0.72) 100%)',
          }}
        />
        <div className="relative z-10 wrap py-7 sm:py-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs text-white/70 flex flex-wrap items-center gap-1.5">
            <Link to="/" className="hover:text-[#FFB066]">
              Home
            </Link>
            <span>/</span>
            <Link to="/packages" className="hover:text-[#FFB066]">
              Holidays
            </Link>
            {activeDest && (
              <>
                <span>/</span>
                <span className="text-white font-semibold">{activeDest.name}</span>
              </>
            )}
            {!activeDest && mode !== 'all' && (
              <>
                <span>/</span>
                <span className="text-white font-semibold">{pageHero.title}</span>
              </>
            )}
          </nav>

          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FFB066]">
                {pageHero.kicker}
              </span>
              <h1 className="mt-1.5 font-display font-bold text-3xl sm:text-4xl lg:text-[42px] leading-tight text-white">
                {pageHero.title}
              </h1>
              <p className="mt-3 text-sm sm:text-[15px] text-white/80 leading-relaxed max-w-2xl">
                {pageHero.subtitle}
              </p>

              {/* Key destination / listing quick facts */}
              <div className="mt-5 flex flex-wrap gap-2.5 text-xs">
                <div className="rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5">
                  <span className="text-white/70">Starting from </span>
                  <strong className="text-[#FFB066] tabular-nums">{formatINR(bannerStartingPrice)}</strong>
                  <span className="text-white/70"> / person</span>
                </div>
                {activeDest ? (
                  <>
                    <div className="rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5">
                      <span className="text-white/70">Best time: </span>
                      <strong className="text-white">{activeDest.bestTime}</strong>
                    </div>
                    <div className="rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5">
                      <span className="text-white/70">Ideal duration: </span>
                      <strong className="text-white">{activeDest.idealDuration}</strong>
                    </div>
                    <div className="rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5">
                      <strong className="text-[#5EE88E]">{activeDest.visaSummary}</strong>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5">
                      <strong className="text-white">500+ itineraries</strong>
                    </div>
                    <div className="rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5">
                      <strong className="text-white">Reserve with ₹5,000 token</strong>
                    </div>
                  </>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to={activeDest ? `/plan-with-experts?dest=${activeDest.slug}` : '/plan-with-experts'}
                  className="btn-o"
                >
                  Customise {activeDest ? activeDest.name : 'Your'} Trip
                </Link>
                {onOpenInquiry && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenInquiry(
                        activeDest?.name || 'Custom Holiday',
                        `Free Quote: ${activeDest ? activeDest.name : pageHero.title}`
                      )
                    }
                    className="rounded-full border border-white/25 bg-white/10 hover:bg-white hover:text-[#21242C] px-5 py-2.5 text-xs font-bold text-white transition-colors cursor-pointer"
                  >
                    Talk to Destination Specialist
                  </button>
                )}
              </div>
            </div>

            {/* ASAP Hit Pick Aside (.hit) */}
            <aside className="lg:col-span-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-4 shadow-2xl">
              <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#FFB066] mb-2">
                <span>✦ ASAP Hit Pick</span>
                <span>{hitPickPkg.durationLabel}</span>
              </div>
              <Link to={`/packages/${hitPickPkg.slug}`} className="group block">
                <div className="flex gap-3 items-center">
                  <div className="w-20 h-16 rounded-xl overflow-hidden shrink-0">
                    <DestinationVisual
                      src={hitPickPkg.image}
                      alt={hitPickPkg.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      eager
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-base text-white leading-snug line-clamp-2 group-hover:text-[#FFB066]">
                      {hitPickPkg.title}
                    </div>
                    <div className="mt-1 text-xs text-white/80 tabular-nums">
                      From <strong className="text-white">{formatINR(hitPickPkg.startingPrice)}</strong> / pax
                    </div>
                  </div>
                </div>
              </Link>
              <div className="mt-3 pt-2.5 border-t border-white/15 flex items-center justify-between text-[11px] text-white/80">
                <span>{hitPickPkg.cities.slice(0, 3).join(' · ')}</span>
                <Link to={`/packages/${hitPickPkg.slug}`} className="font-bold text-[#FFB066] hover:underline shrink-0">
                  View →
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Cream Trust Strip (.tstrip) */}
      <div className="bg-[#FFF5EB] border-b border-[#EFE0CF]">
        <div className="wrap py-3 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-[#2B2B2B]">
          <span className="flex items-center gap-1.5">
            <strong className="text-[#E46F00]">★ 4.7/5</strong> Google Verified Reviews
          </span>
          <span className="flex items-center gap-1.5">
            <strong className="text-[#E46F00]">✓ 100% Customisable</strong> Hotels &amp; Transfers
          </span>
          <span className="flex items-center gap-1.5">
            <strong className="text-[#E46F00]">✓ IATA Accredited</strong> Agency Since 2016
          </span>
          <span className="flex items-center gap-1.5">
            <strong className="text-[#E46F00]">✓ ₹5,000 Token</strong> Reserve Now, Pay Later
          </span>
        </div>
      </div>

      {/* Sticky Jump Navigation (.jn) */}
      <div className="sticky top-[84px] z-30 bg-white/95 backdrop-blur-md border-b border-[#EFE4D7]">
        <div className="wrap h-11 flex items-center gap-5 overflow-x-auto text-xs font-bold text-[#6B6F78] no-scrollbar">
          <a href="#pkg-results" className="text-[#E46F00] whitespace-nowrap">
            Packages ({filteredPackages.length})
          </a>
          {activeDest ? (
            <>
              <a href="#dest-attractions" className="hover:text-[#21242C] whitespace-nowrap">
                Top attractions
              </a>
              <a href="#dest-places" className="hover:text-[#21242C] whitespace-nowrap">
                Places to visit
              </a>
              <a href="#dest-experiences" className="hover:text-[#21242C] whitespace-nowrap">
                Must-do experiences
              </a>
              <a href="#dest-food" className="hover:text-[#21242C] whitespace-nowrap">
                Food highlights
              </a>
              <a href="#dest-faqs" className="hover:text-[#21242C] whitespace-nowrap">
                FAQs
              </a>
            </>
          ) : (
            <>
              <Link to="/international-tour-packages" className="hover:text-[#21242C] whitespace-nowrap">
                International
              </Link>
              <Link to="/india-tour-packages" className="hover:text-[#21242C] whitespace-nowrap">
                India &amp; Neighbours
              </Link>
              <Link to="/honeymoon-packages" className="hover:text-[#21242C] whitespace-nowrap">
                Honeymoon Specials
              </Link>
              <Link to="/luxury-tour-packages" className="hover:text-[#21242C] whitespace-nowrap">
                Luxury Holidays
              </Link>
              <Link to="/weekend-getaways" className="hover:text-[#21242C] whitespace-nowrap">
                Weekend Getaways
              </Link>
              <Link to="/cruise-packages" className="hover:text-[#21242C] whitespace-nowrap">
                Cruise Holidays
              </Link>
              <Link to="/destinations" className="hover:text-[#21242C] whitespace-nowrap">
                All 19 Destinations →
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Main Listing Grid (.blist) */}
      <div id="pkg-results" className="wrap pt-8">
        <div className="flex items-center justify-between gap-3 mb-4 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="rounded-full border border-[#E9E6E2] bg-white px-4 py-2 text-xs font-bold text-[#2B2B2B]"
          >
            {mobileFiltersOpen ? 'Hide Filters ✕' : 'Filter Packages ⚙'}
          </button>
          <span className="text-xs text-[#6B6F78] font-semibold">
            {filteredPackages.length} itineraries found
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[248px_1fr] gap-6 items-start">
          {/* Left Filter Sidebar */}
          <aside
            className={`${
              mobileFiltersOpen ? 'block' : 'hidden'
            } lg:block rounded-2xl border border-[#EFE4D7] bg-white p-4 space-y-4 lg:sticky lg:top-[138px]`}
          >
            <div className="flex items-center justify-between border-b border-[#F2E6D8] pb-3">
              <h2 className="font-display font-bold text-lg text-[#2B2B2B]">Refine Holidays</h2>
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-bold text-[#E46F00] hover:underline cursor-pointer"
              >
                Reset all
              </button>
            </div>

            {/* Search Input */}
            <div>
              <label htmlFor="pkg-search" className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#6B6F78] mb-1.5">
                Search City / Package
              </label>
              <input
                id="pkg-search"
                type="text"
                value={query}
                onChange={(e) => updateParam('q', e.target.value)}
                placeholder="e.g. Bali, Ubud, Kashmir..."
                className="w-full rounded-xl border border-[#E9E6E2] px-3 py-2 text-sm text-[#21242C] outline-none focus:border-[#FF8000]"
              />
            </div>

            {/* Region (hidden on destination/preset routes if locked) */}
            {mode === 'all' && (
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#6B6F78] mb-2">
                  Region
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(['All', 'International', 'Domestic'] as const).map((reg) => (
                    <button
                      key={reg}
                      type="button"
                      onClick={() => updateParam('region', reg)}
                      className={`rounded-full px-3 py-1 text-xs font-bold border transition-colors cursor-pointer ${
                        effectiveRegion === reg
                          ? 'bg-[#FF8000] border-[#FF8000] text-white'
                          : 'border-[#E9E6E2] text-[#2B2B2B] hover:border-[#FFB066]'
                      }`}
                    >
                      {reg === 'Domestic' ? 'India' : reg}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Traveller Style */}
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#6B6F78] mb-2">
                Who’s Coming Along?
              </div>
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => updateParam('style', 'All')}
                  className={`w-full text-left rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    effectiveStyle === 'All'
                      ? 'bg-[#FFF1E3] text-[#E46F00]'
                      : 'text-[#2B2B2B] hover:bg-[#FFF8F0]'
                  }`}
                >
                  All Travellers
                </button>
                {TRAVEL_STYLES.map((st) => (
                  <button
                    key={st.value}
                    type="button"
                    onClick={() => updateParam('style', st.value)}
                    className={`w-full text-left rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      effectiveStyle === st.value
                        ? 'bg-[#FFF1E3] text-[#E46F00]'
                        : 'text-[#2B2B2B] hover:bg-[#FFF8F0]'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Duration */}
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#6B6F78] mb-2">
                Holiday Duration
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: '', label: 'Any' },
                  { id: '3-5', label: '3–5 Nights' },
                  { id: '6-9', label: '6–9 Nights' },
                  { id: '10+', label: '10+ Nights' },
                ].map((d) => (
                  <button
                    key={d.label}
                    type="button"
                    onClick={() => updateParam('duration', d.id)}
                    className={`rounded-full px-3 py-1 text-xs font-bold border transition-colors cursor-pointer ${
                      duration === d.id
                        ? 'bg-[#2B2B2B] border-[#2B2B2B] text-white'
                        : 'border-[#E9E6E2] text-[#2B2B2B] hover:border-[#FFB066]'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Max Budget */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                <span className="text-[#6B6F78] uppercase tracking-wider text-[11px]">Max Budget</span>
                <span className="text-[#E46F00] tabular-nums">{formatINR(maxBudget)}</span>
              </div>
              <input
                type="range"
                min={20000}
                max={300000}
                step={5000}
                value={maxBudget}
                onChange={(e) => updateParam('budget', e.target.value)}
                aria-label="Maximum package budget per person"
                className="w-full accent-[#FF8000]"
              />
              <div className="flex justify-between text-[10px] text-[#6B6F78] mt-1 tabular-nums">
                <span>₹20,000</span>
                <span>₹3,00,000</span>
              </div>
            </div>

            {/* Quick custom CTA in sidebar */}
            <div className="rounded-xl bg-[#FFF8F0] border border-[#EFE0CF] p-3.5 space-y-2">
              <div className="font-display font-bold text-base text-[#2B2B2B]">Want changes to hotels or nights?</div>
              <p className="text-xs text-[#6B6F78]">
                Every itinerary can be customised to your dates, airport, and hotel star rating.
              </p>
              <Link
                to={activeDest ? `/plan-with-experts?dest=${activeDest.slug}` : '/plan-with-experts'}
                className="block text-center rounded-full bg-[#FF8000] hover:bg-[#E46F00] py-2 text-xs font-extrabold text-white transition-colors"
              >
                Plan Your Own Trip →
              </Link>
            </div>
          </aside>

          {/* Right Package Results */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white border border-[#EFE4D7] px-4 py-3">
              <div className="text-xs text-[#6B6F78]">
                Showing <strong className="text-[#21242C]">{filteredPackages.length}</strong> curated{' '}
                {activeDest ? `${activeDest.name} ` : ''}itineraries ·{' '}
                <span className="text-[#9A8E80]">Sample rates (demo catalog)</span>
              </div>
              <div className="flex items-center gap-2">
                <label htmlFor="pkg-sort" className="text-xs font-bold text-[#6B6F78]">
                  Sort:
                </label>
                <select
                  id="pkg-sort"
                  value={sort}
                  onChange={(e) => updateParam('sort', e.target.value)}
                  className="rounded-full border border-[#E9E6E2] bg-white px-3 py-1.5 text-xs font-bold text-[#21242C] outline-none focus:border-[#FF8000]"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="duration-asc">Duration: Shortest</option>
                </select>
              </div>
            </div>

            {filteredPackages.length === 0 ? (
              <div className="rounded-[22px] border border-[#EFE4D7] bg-white p-8 sm:p-10 text-center space-y-4">
                <h2 className="font-display font-bold text-2xl text-[#2B2B2B]">
                  {activeDest
                    ? `Customise your ${activeDest.name} itinerary from ${formatINR(activeDest.startingPrice)}`
                    : 'No packages match those exact filters'}
                </h2>
                <p className="text-sm text-[#6B6F78] max-w-lg mx-auto">
                  {activeDest
                    ? `Our ${activeDest.name} destination desk builds bespoke hotels, transfers, and flights tailored to your exact travel month and group size.`
                    : 'Try raising the budget slider or clearing filters, or ask our experts to build a bespoke quote.'}
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-1">
                  {(query || duration || effectiveStyle !== 'All' || maxBudget < 300000) && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="rounded-full border border-[#E9E6E2] px-5 py-2.5 text-xs font-bold text-[#2B2B2B] hover:border-[#FF8000] cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  )}
                  <Link
                    to={activeDest ? `/plan-with-experts?dest=${activeDest.slug}` : '/plan-with-experts'}
                    className="btn-o"
                  >
                    Build Custom {activeDest ? activeDest.name : ''} Quote
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredPackages.map((pkg) => (
                  <PackageCard key={pkg.slug} pkg={pkg} onOpenInquiry={onOpenInquiry} />
                ))}
              </div>
            )}

            {/* Same-region recommendations when destination is active */}
            {activeDest && sameRegionPackages.length > 0 && (
              <div className="pt-4">
                <h3 className="asap-ttl text-xl mb-4">
                  Popular {activeDest.region === 'Domestic' ? 'India' : 'International'} Alternatives
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {sameRegionPackages.map((pkg) => (
                    <PackageCard key={pkg.slug} pkg={pkg} onOpenInquiry={onOpenInquiry} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Destination Guide Sections (Attractions, Places, Experiences, Food, FAQs) */}
      {activeDest && (
        <div className="wrap mt-14 space-y-12">
          <section id="dest-attractions" className="rounded-[24px] bg-[#FFF8F0] border border-[#EFE0CF] p-6 sm:p-8">
            <span className="asap-kick">Sightseeing Guide</span>
            <h2 className="asap-stl">
              Top Attractions in <em>{activeDest.name}</em>
            </h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeDest.attractions.map((attr) => (
                <div key={attr.title} className="rounded-2xl bg-white border border-[#EFE4D7] p-4">
                  <h3 className="font-display font-bold text-lg text-[#2B2B2B]">{attr.title}</h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#6B6F78]">{attr.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="dest-places" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[22px] bg-white border border-[#EFE4D7] p-6">
              <span className="asap-kick">Where You’ll Stay &amp; Explore</span>
              <h2 className="font-display font-bold text-2xl text-[#2B2B2B]">Places to Visit in {activeDest.name}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeDest.placesToVisit.map((place) => (
                  <span
                    key={place}
                    className="rounded-full bg-[#FFF5EB] border border-[#F0D9C0] px-3.5 py-1.5 text-xs font-bold text-[#2B2B2B]"
                  >
                    {place}
                  </span>
                ))}
              </div>
            </div>

            <div id="dest-experiences" className="rounded-[22px] bg-white border border-[#EFE4D7] p-6">
              <span className="asap-kick">Signature Moments</span>
              <h2 className="font-display font-bold text-2xl text-[#2B2B2B]">Must-Do Experiences</h2>
              <ul className="mt-4 space-y-2 text-sm text-[#2B2B2B]">
                {activeDest.experiences.map((exp) => (
                  <li key={exp} className="flex items-start gap-2">
                    <span className="text-[#FF8000] font-bold">✓</span>
                    <span>{exp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="dest-food" className="rounded-[22px] bg-white border border-[#EFE4D7] p-6 sm:p-7">
            <span className="asap-kick">Culinary Notes</span>
            <h2 className="font-display font-bold text-2xl text-[#2B2B2B]">Local &amp; Indian Food in {activeDest.name}</h2>
            <p className="mt-1 text-xs text-[#6B6F78]">
              Vegetarian, Jain, and authentic local tasting options arranged across all hotel stays.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {activeDest.foodHighlights.map((food) => (
                <span
                  key={food}
                  className="rounded-xl bg-[#FFF8F0] border border-[#EFE0CF] px-3.5 py-2 text-xs font-bold text-[#2B2B2B]"
                >
                  {food}
                </span>
              ))}
            </div>
          </section>

          <section id="dest-faqs" className="rounded-[22px] bg-white border border-[#EFE4D7] p-6 sm:p-8">
            <span className="asap-kick">Good to Know</span>
            <h2 className="asap-stl mb-4">
              {activeDest.name} Holiday <em>FAQs</em>
            </h2>
            <div className="divide-y divide-[#EFE4D7]">
              {[
                {
                  q: `What is the best time to book a ${activeDest.name} tour package?`,
                  a: `The best window for ${activeDest.name} is ${activeDest.bestTime}, with an ideal trip length of ${activeDest.idealDuration}.`,
                },
                {
                  q: `How do visa requirements work for Indian travellers visiting ${activeDest.name}?`,
                  a: activeDest.visaSummary,
                },
                ...GENERAL_FAQS.slice(0, 2),
              ].map((faq, idx) => {
                const open = openFaqIdx === idx;
                return (
                  <div key={faq.q} className="py-3.5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(open ? null : idx)}
                      aria-expanded={open}
                      className="w-full flex items-center justify-between gap-4 text-left font-bold text-sm text-[#2B2B2B] cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <span className="text-[#FF8000] text-lg leading-none">{open ? '−' : '+'}</span>
                    </button>
                    {open && <p className="mt-2 text-sm text-[#6B6F78] leading-relaxed">{faq.a}</p>}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
