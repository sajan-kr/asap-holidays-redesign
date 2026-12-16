import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { DESTINATIONS } from '../data/travelData';

const MENU1: Array<{ label: string; to: string; tag?: 'TRENDING' | 'HONEYMOON' | 'SEASON' | 'POPULAR' | 'NEW' }> = [
  { label: 'Bali', to: '/bali-tour-packages', tag: 'TRENDING' },
  { label: 'Maldives', to: '/maldives-tour-packages', tag: 'HONEYMOON' },
  { label: 'Kashmir', to: '/kashmir-tour-packages', tag: 'SEASON' },
  { label: 'Kerala', to: '/kerala-tour-packages', tag: 'SEASON' },
  { label: 'Thailand', to: '/thailand-tour-packages', tag: 'POPULAR' },
  { label: 'Dubai', to: '/dubai-tour-packages', tag: 'POPULAR' },
  { label: 'Singapore', to: '/singapore-tour-packages' },
  { label: 'Malaysia', to: '/malaysia-tour-packages' },
  { label: 'Vietnam', to: '/vietnam-tour-packages' },
  { label: 'Europe', to: '/europe-tour-packages' },
  { label: 'Japan', to: '/japan-tour-packages', tag: 'NEW' },
  { label: 'Australia', to: '/australia-tour-packages', tag: 'NEW' },
  { label: 'Nepal', to: '/nepal-tour-packages' },
  { label: 'Andaman', to: '/andaman-tour-packages' },
  { label: 'Ladakh', to: '/ladakh-tour-packages' },
  { label: 'Himachal', to: '/himachal-tour-packages' },
  { label: 'Georgia', to: '/georgia-tour-packages' },
  { label: 'Azerbaijan', to: '/azerbaijan-tour-packages' },
  { label: 'Goa', to: '/goa-tour-packages' },
  { label: 'Explore 26+ Destinations →', to: '/destinations' },
];

const MENU2: Array<{ label: string; to: string; tag?: 'TRENDING' | 'HONEYMOON' | 'SEASON' | 'POPULAR' | 'NEW' | 'YATRA' }> = [
  { label: 'International Tour Packages', to: '/international-tour-packages' },
  { label: 'India Tour Packages', to: '/india-tour-packages' },
  { label: 'Thailand Packages', to: '/thailand-tour-packages', tag: 'POPULAR' },
  { label: 'Bali Packages', to: '/bali-tour-packages', tag: 'TRENDING' },
  { label: 'Dubai Packages', to: '/dubai-tour-packages' },
  { label: 'Maldives Packages', to: '/maldives-tour-packages', tag: 'HONEYMOON' },
  { label: 'Europe Packages', to: '/europe-tour-packages' },
  { label: 'Singapore Packages', to: '/singapore-tour-packages' },
  { label: 'Malaysia Packages', to: '/malaysia-tour-packages' },
  { label: 'Vietnam Packages', to: '/vietnam-tour-packages' },
  { label: 'Japan Packages', to: '/japan-tour-packages' },
  { label: 'Georgia Packages', to: '/georgia-tour-packages', tag: 'NEW' },
  { label: 'Azerbaijan Packages', to: '/azerbaijan-tour-packages' },
  { label: 'Australia Packages', to: '/australia-tour-packages' },
  { label: 'Kashmir Packages', to: '/kashmir-tour-packages', tag: 'SEASON' },
  { label: 'Kerala Packages', to: '/kerala-tour-packages', tag: 'SEASON' },
  { label: 'Ladakh Packages', to: '/ladakh-tour-packages' },
  { label: 'Goa Packages', to: '/goa-tour-packages' },
  { label: 'Andaman Packages', to: '/andaman-tour-packages' },
  { label: 'Honeymoon Specials', to: '/honeymoon-packages', tag: 'HONEYMOON' },
];

const TAG_COLORS: Record<string, string> = {
  TRENDING: 'bg-[#FFF1E3] text-[#C25E00]',
  HONEYMOON: 'bg-[#FDE7EF] text-[#C2185B]',
  SEASON: 'bg-[#EAF7EA] text-[#2E7D32]',
  POPULAR: 'bg-[#E6F2FF] text-[#1565C0]',
  NEW: 'bg-[#F3E8FF] text-[#7B1FA2]',
  YATRA: 'bg-[#FFF3E0] text-[#E65100]',
};

interface HeaderProps {
  onOpenPlanWizard?: (dest?: string) => void;
  onOpenInquiry?: (dest?: string) => void;
}

export function IataLogo({ className = 'h-[17px] w-auto block' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 3.3 24 16.7" role="img" aria-label="IATA">
      <path
        fill="#004E81"
        d="m3.417 19.695.98-4.885H5.99l-.973 4.884zm4.808-1.6h1.012l-.26-1.792zm-2.235 1.6 2.412-4.885h1.57l.99 4.884H9.487l-.088-.58H7.827l-.25.58zm6.439 0 .547-3.674h-1.394l.238-1.233h4.28l-.237 1.233h-1.327L14 19.695zm5.354-1.6h1.012l-.26-1.792zm-2.23 1.6 2.407-4.885h1.57l.99 4.884h-1.487l-.073-.58h-1.57l-.25.58zM24 9.289h-7.495c-.276 1.372-1.228 2.517-3.125 3.308.215.652.95 1.255 1.714 1.255h4.066c.62 0 1.112-.52 1.31-.94h-4.13c-.254-.044-.265-.25-.01-.271h4.06c.524 0 1-.448 1.276-.935h-4.73c-.237-.04-.237-.238 0-.277h4.77c.48 0 .918-.558 1.1-.934h-5.232c-.26-.033-.26-.277 0-.282H22.9c.415 0 .819-.454 1.1-.924m-24 0h7.495c.27 1.372 1.228 2.517 3.12 3.308-.216.652-.952 1.255-1.715 1.255H4.84c-.62 0-1.112-.52-1.311-.94h4.13c.25-.044.266-.25.01-.271H3.608c-.525 0-1-.448-1.272-.935H7.07c.238-.04.238-.238 0-.277H2.3c-.481 0-.918-.558-1.1-.934h5.232c.26-.033.26-.277 0-.282H1.106c-.42 0-.824-.454-1.106-.924m9.569-4.114c.277.238.586.448.918.58.282-.553.675-1.028 1.129-1.45a4.05 4.05 0 0 0-2.047.87M8.242 7.902h1.67a5.4 5.4 0 0 1 .454-1.91 4 4 0 0 1-1.002-.63 3.83 3.83 0 0 0-1.122 2.54m3.628-1.567V7.9H10.2a4.6 4.6 0 0 1 .414-1.815c.399.143.83.237 1.256.25m2.56-1.161a3.4 3.4 0 0 1-.917.58 5.2 5.2 0 0 0-1.134-1.443 4 4 0 0 1 2.052.863zM15.754 7.9h-1.665a5.1 5.1 0 0 0-.442-1.91c.354-.165.69-.375.984-.63a3.72 3.72 0 0 1 1.123 2.54M12.14 6.335V7.9h1.66c0-.631-.155-1.234-.415-1.815a4 4 0 0 1-1.245.25m-2.571 4.57c.277-.216.597-.454.918-.57.299.559.67 1.018 1.129 1.433a4.05 4.05 0 0 1-2.047-.863M8.242 8.173h1.67c.039.69.182 1.3.454 1.924a4.2 4.2 0 0 0-1.002.625 3.86 3.86 0 0 1-1.122-2.55zm3.628 1.57v-1.57H10.2c.01.63.154 1.255.414 1.814.399-.144.83-.232 1.256-.244m2.56 1.162a3.4 3.4 0 0 0-.917-.57 5.1 5.1 0 0 1-1.134 1.433 4.1 4.1 0 0 0 2.052-.863zm1.323-2.732h-1.665a5.1 5.1 0 0 1-.442 1.924c.354.166.674.366.984.625a3.8 3.8 0 0 0 1.123-2.55zm-3.612 1.57v-1.57h1.66c0 .63-.155 1.244-.415 1.814a4 4 0 0 0-1.245-.244m-.271-5.276a4.4 4.4 0 0 0-1.123 1.382c.36.122.74.222 1.123.222zm.27 0c.444.365.847.846 1.113 1.382a3.3 3.3 0 0 1-1.112.222zm-.27 7.146a4.2 4.2 0 0 1-1.123-1.388c.36-.128.74-.2 1.123-.2zm.27.01c.444-.37.847-.867 1.113-1.4a3.7 3.7 0 0 0-1.112-.197z"
      />
    </svg>
  );
}

export function BrandWordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#FF9A2E] via-[#FF8000] to-[#E46F00] text-white shadow-[0_6px_16px_-4px_rgba(255,128,0,0.65)] shrink-0">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 17l18-10-4 14-5.5-4.5L7 19l1-5.5L3 17z" />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block font-extrabold tracking-tight text-[19px] text-white">
          ASAP <span className="text-[#FF8000]">HOLIDAYS</span>
        </span>
        <span className="block text-[9.5px] font-semibold tracking-[0.14em] uppercase text-white/75 mt-0.5">
          VMS Travel Tech Pvt. Ltd.
        </span>
      </span>
    </span>
  );
}

export function Header({ onOpenPlanWizard, onOpenInquiry }: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const [openMenu, setOpenMenu] = useState<'m1' | 'm2' | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [stickyVisible, setStickyVisible] = useState(false);
  const [stickyQuery, setStickyQuery] = useState('');
  const [loggedUser, setLoggedUser] = useState<string | null>(null);

  const navCapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setDrawerOpen(false);
    try {
      const saved = localStorage.getItem('asap_user_name');
      setLoggedUser(saved ? saved.slice(0, 16) : null);
    } catch {
      setLoggedUser(null);
    }
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navCapRef.current && !navCapRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setDrawerOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    if (!isHome) {
      setStickyVisible(false);
      return;
    }
    const onScroll = () => {
      setStickyVisible(window.scrollY > window.innerHeight * 0.68);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  const handleStickySearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = stickyQuery.trim().toLowerCase();
    if (!q) {
      if (onOpenPlanWizard) onOpenPlanWizard();
      else navigate('/plan-with-experts');
      return;
    }
    const hit =
      DESTINATIONS.find((d) => d.name.toLowerCase() === q) ||
      DESTINATIONS.find((d) => d.name.toLowerCase().startsWith(q)) ||
      DESTINATIONS.find((d) => d.name.toLowerCase().includes(q));
    if (hit) {
      navigate(`/${hit.slug}-tour-packages`);
    } else if (onOpenInquiry) {
      onOpenInquiry(stickyQuery.trim());
    } else {
      navigate(`/plan-with-experts?q=${encodeURIComponent(stickyQuery.trim())}`);
    }
  };

  return (
    <>
      <header
        className={`w-full z-40 transition-colors ${
          isHome
            ? 'absolute top-0 left-0 right-0 bg-gradient-to-b from-black/75 via-black/40 to-transparent text-white'
            : 'sticky top-0 bg-[#1B1714] text-white border-b border-white/10'
        }`}
      >
        {/* Top Utility Strip (.hx-strip) */}
        <div className="border-b border-white/10 bg-black/35 text-[11.5px] text-white/85">
          <div className="wrap h-8 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0 truncate">
              <a
                href="tel:+911140014001"
                className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#FFB066] transition-colors shrink-0 tabular-nums"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                </svg>
                +91-11-40014001
              </a>
              <span className="hidden sm:inline-block h-3 w-px bg-white/20" />
              <a
                href="https://wa.me/919205129996?text=Hi%20I%20am%20looking%20for%20tour%20package"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-[#5EE88E] hover:text-white transition-colors shrink-0 tabular-nums"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
                  <path d="M3 21l1.7-5A9 9 0 1 1 8 19.3z" />
                </svg>
                WhatsApp +91-9205129996
              </a>
              <span className="hidden md:inline-block h-3 w-px bg-white/20" />
              <a
                href="mailto:web@asapholidays.com"
                className="hidden md:inline-flex items-center gap-1.5 text-white/80 hover:text-white transition-colors shrink-0"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
                web@asapholidays.com
              </a>
            </div>

            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <span className="inline-flex items-center gap-1.5">
                <span className="grid place-items-center bg-white rounded px-1.5 py-0.5">
                  <IataLogo className="h-[13px] w-auto block" />
                </span>
                <span className="font-semibold text-white">IATA Accredited Company</span>
              </span>
              <span className="h-3 w-px bg-white/20" />
              <span className="text-white/85">
                <span className="text-[#FF8000] mr-1">✦</span>
                Trusted by travellers · <b className="text-white">Best Tour &amp; Travel Agency in Delhi</b>
                <span className="text-[#FF8000] ml-1">✦</span>
              </span>
            </div>
          </div>
        </div>

        {/* Main Header Row */}
        <div className="wrap h-16 flex items-center justify-between gap-3">
          <Link to="/" aria-label="ASAP Holidays home" className="shrink-0">
            <BrandWordmark />
          </Link>

          {/* Center Glass Capsule (.hx-cap) */}
          <div
            ref={navCapRef}
            className="hidden lg:flex items-center gap-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-1.5 py-1 relative"
          >
            {/* Explore Destinations */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === 'm1'}
                onClick={() => setOpenMenu((prev) => (prev === 'm1' ? null : 'm1'))}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                  openMenu === 'm1' ? 'bg-white text-[#21242C]' : 'text-white/95 hover:bg-white/10'
                }`}
              >
                Explore Destinations
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {openMenu === 'm1' && (
                <div className="absolute left-0 top-full mt-3 w-[640px] rounded-2xl bg-white text-[#21242C] p-5 shadow-2xl border border-[#EFE4D7] z-50">
                  <div className="flex items-center justify-between border-b border-[#EFE4D7] pb-2.5 mb-3">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#E46F00]">
                      Popular Destinations
                    </span>
                    <Link
                      to="/destinations"
                      onClick={() => setOpenMenu(null)}
                      className="text-xs font-bold text-[#E46F00] hover:underline"
                    >
                      View all 26+ destinations →
                    </Link>
                  </div>
                  <div className="grid grid-cols-3 gap-x-4 gap-y-1.5">
                    {MENU1.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        onClick={() => setOpenMenu(null)}
                        className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[13px] font-semibold transition-colors hover:bg-[#FFF5EB] hover:text-[#E46F00] ${
                          item.to === '/destinations' ? 'text-[#E46F00] font-bold col-span-2' : 'text-[#2B2B2B]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {item.tag && (
                          <span className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold tracking-wider ${TAG_COLORS[item.tag]}`}>
                            {item.tag}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Holiday Tour Packages */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === 'm2'}
                onClick={() => setOpenMenu((prev) => (prev === 'm2' ? null : 'm2'))}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                  openMenu === 'm2' ? 'bg-white text-[#21242C]' : 'text-white/95 hover:bg-white/10'
                }`}
              >
                Holiday Tour Packages
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {openMenu === 'm2' && (
                <div className="absolute left-0 top-full mt-3 w-[670px] rounded-2xl bg-white text-[#21242C] p-5 shadow-2xl border border-[#EFE4D7] z-50">
                  <div className="flex items-center justify-between border-b border-[#EFE4D7] pb-2.5 mb-3">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#E46F00]">
                      Holiday Tour Packages
                    </span>
                    <Link
                      to="/packages"
                      onClick={() => setOpenMenu(null)}
                      className="text-xs font-bold text-[#E46F00] hover:underline"
                    >
                      Browse all itineraries →
                    </Link>
                  </div>
                  <div className="grid grid-cols-3 gap-x-4 gap-y-1.5">
                    {MENU2.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        onClick={() => setOpenMenu(null)}
                        className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[13px] font-semibold text-[#2B2B2B] transition-colors hover:bg-[#FFF5EB] hover:text-[#E46F00]"
                      >
                        <span className="truncate">{item.label}</span>
                        {item.tag && (
                          <span className={`shrink-0 px-1.5 py-0.5 rounded text-[9px] font-extrabold tracking-wider ${TAG_COLORS[item.tag]}`}>
                            {item.tag}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/flights"
              className="rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-white/95 hover:bg-white/10 transition-colors"
            >
              Flights
            </Link>
            <Link
              to="/cruise-packages"
              className="rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-white/95 hover:bg-white/10 transition-colors"
            >
              Cruise
            </Link>
            <Link
              to="/visa"
              className="rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-white/95 hover:bg-white/10 transition-colors"
            >
              Visa
            </Link>
          </div>

          {/* Right Actions (.nav) */}
          <nav className="flex items-center gap-2.5 shrink-0" aria-label="Main">
            <Link
              to="/plan-with-experts"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF9A2E] via-[#FF8000] to-[#E46F00] px-4 py-2 text-[13px] font-bold text-white shadow-[0_10px_22px_-10px_rgba(255,128,0,0.8)] hover:brightness-105 transition"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z" />
              </svg>
              Plan with Experts
            </Link>

            <Link
              to={loggedUser ? '/account' : '/login'}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[13px] font-semibold text-white hover:bg-white hover:text-[#21242C] transition-colors"
            >
              {loggedUser ? (
                <>
                  <span className="h-4 w-4 rounded-full bg-[#FF8000] text-white grid place-items-center text-[10px] font-bold">
                    {loggedUser.charAt(0).toUpperCase()}
                  </span>
                  <span className="max-w-[110px] truncate">{loggedUser}</span>
                </>
              ) : (
                'Login'
              )}
            </Link>

            <button
              type="button"
              id="ham"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden grid h-10 w-10 place-items-center rounded-xl border border-white/20 bg-white/10 text-white cursor-pointer"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
          </nav>
        </div>
      </header>

      {/* Sticky Quick Search Header on Homepage Scroll */}
      {isHome && stickyVisible && (
        <div className="fixed top-0 left-0 right-0 z-40 bg-[#1B1714]/95 backdrop-blur-md border-b border-white/10 shadow-xl hidden md:block">
          <div className="wrap h-14 flex items-center justify-between gap-4">
            <Link to="/" className="shrink-0">
              <span className="font-extrabold text-[17px] text-white tracking-tight">
                ASAP <span className="text-[#FF8000]">HOLIDAYS</span>
              </span>
            </Link>
            <form onSubmit={handleStickySearch} className="flex items-center gap-2 flex-1 max-w-md bg-white rounded-full pl-4 pr-1.5 py-1">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B6F78" strokeWidth="2.4">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                type="text"
                value={stickyQuery}
                onChange={(e) => setStickyQuery(e.target.value)}
                placeholder="Search from 26+ destinations"
                className="flex-1 text-sm text-[#21242C] outline-none bg-transparent"
              />
              <button
                type="submit"
                className="rounded-full bg-[#FF8000] hover:bg-[#E46F00] px-4 py-1 text-xs font-extrabold text-white cursor-pointer"
              >
                Go
              </button>
            </form>
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href="tel:+911140014001"
                className="text-xs font-bold text-white/90 hover:text-[#FFB066] tabular-nums"
              >
                +91-11-40014001
              </a>
              <button
                type="button"
                onClick={() => (onOpenPlanWizard ? onOpenPlanWizard() : navigate('/plan-with-experts'))}
                className="rounded-full bg-gradient-to-r from-[#FF9A2E] to-[#E46F00] px-4 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                Plan with Experts
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end lg:hidden"
          onClick={() => setDrawerOpen(false)}
        >
          <nav
            aria-label="Mobile Menu"
            className="w-full max-w-xs h-full bg-[#1E1915] text-white flex flex-col justify-between overflow-y-auto p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <BrandWordmark />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setDrawerOpen(false)}
                  className="h-9 w-9 grid place-items-center rounded-full bg-white/10 text-white"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/international-tour-packages"
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-xl bg-white/10 px-3 py-2.5 text-xs font-bold text-white"
                >
                  International Packages
                </Link>
                <Link
                  to="/india-tour-packages"
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-xl bg-white/10 px-3 py-2.5 text-xs font-bold text-white"
                >
                  India Packages
                </Link>
                <Link
                  to="/honeymoon-packages"
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-xl bg-white/10 px-3 py-2.5 text-xs font-bold text-white"
                >
                  Honeymoon Specials
                </Link>
                <Link
                  to="/plan-with-experts"
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-xl bg-[#FF8000] px-3 py-2.5 text-xs font-extrabold text-white"
                >
                  Plan with Experts
                </Link>
              </div>

              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#FFB066] mb-2">
                  Trending Destinations
                </div>
                <div className="grid grid-cols-2 gap-1.5 text-sm">
                  {DESTINATIONS.slice(0, 10).map((d) => (
                    <Link
                      key={d.slug}
                      to={`/${d.slug}-tour-packages`}
                      onClick={() => setDrawerOpen(false)}
                      className="rounded-lg px-2.5 py-1.5 text-white/85 hover:bg-white/10 hover:text-white"
                    >
                      {d.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#FFB066] mb-2">
                  Services &amp; Info
                </div>
                <div className="grid grid-cols-2 gap-1.5 text-sm">
                  <Link to="/flights" onClick={() => setDrawerOpen(false)} className="rounded-lg px-2.5 py-1.5 text-white/85 hover:bg-white/10">Flights</Link>
                  <Link to="/cruise-packages" onClick={() => setDrawerOpen(false)} className="rounded-lg px-2.5 py-1.5 text-white/85 hover:bg-white/10">Cruise</Link>
                  <Link to="/visa" onClick={() => setDrawerOpen(false)} className="rounded-lg px-2.5 py-1.5 text-white/85 hover:bg-white/10">Visa</Link>
                  <Link to="/blog" onClick={() => setDrawerOpen(false)} className="rounded-lg px-2.5 py-1.5 text-white/85 hover:bg-white/10">Blog</Link>
                  <Link to="/about" onClick={() => setDrawerOpen(false)} className="rounded-lg px-2.5 py-1.5 text-white/85 hover:bg-white/10">About us</Link>
                  <Link to="/contact" onClick={() => setDrawerOpen(false)} className="rounded-lg px-2.5 py-1.5 text-white/85 hover:bg-white/10">Contact</Link>
                  <Link to="/pay-online" onClick={() => setDrawerOpen(false)} className="rounded-lg px-2.5 py-1.5 text-white/85 hover:bg-white/10">Pay online</Link>
                  <Link to={loggedUser ? '/account' : '/login'} onClick={() => setDrawerOpen(false)} className="rounded-lg px-2.5 py-1.5 text-white/85 hover:bg-white/10">
                    {loggedUser ? 'My trips' : 'Login'}
                  </Link>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="tel:+911140014001"
                  className="rounded-xl bg-white/10 py-2.5 text-center text-xs font-bold text-white"
                >
                  Call us
                </a>
                <a
                  href="https://wa.me/919205129996?text=Hi%20I%20am%20looking%20for%20tour%20package"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-[#25D366] py-2.5 text-center text-xs font-extrabold text-white"
                >
                  WhatsApp
                </a>
              </div>
              <div className="text-center text-xs text-white/70">web@asapholidays.com</div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
