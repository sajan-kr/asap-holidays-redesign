import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { DESTINATIONS, formatINR } from '../data/travelData';
import { DestinationVisual } from './DestinationVisual';

interface MobileBottomNavProps {
  onOpenInquiry: (dest?: string, title?: string) => void;
}

export function MobileBottomNav({ onOpenInquiry }: MobileBottomNavProps) {
  const { pathname } = useLocation();
  const [sheet, setSheet] = useState<'explore' | 'contact' | null>(null);

  const isHome = pathname === '/';
  const isTrips = pathname === '/account' || pathname === '/my-trips';
  const isPlan = pathname === '/plan-with-experts' || pathname === '/customize' || pathname === '/plan-my-trip';

  const trendingDests = DESTINATIONS.slice(0, 6);

  return (
    <>
      <nav
        id="aTab"
        aria-label="App menu"
        className="md:hidden fixed left-0 right-0 bottom-0 z-40 grid grid-cols-5 bg-white/95 backdrop-blur-md border-t border-[#EFE4D7] px-1 pt-1.5 pb-[max(6px,env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgba(43,43,43,0.08)]"
      >
        <Link
          to="/"
          onClick={() => setSheet(null)}
          className={`flex flex-col items-center gap-0.5 py-1 text-[10.5px] font-bold ${
            isHome && !sheet ? 'text-[#E46F00]' : 'text-[#7A6E62]'
          }`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={isHome ? 2.4 : 2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 11 12 4l9 7" />
            <path d="M5 10v10h14V10" />
          </svg>
          Home
        </Link>

        <button
          type="button"
          onClick={() => setSheet(sheet === 'explore' ? null : 'explore')}
          className={`flex flex-col items-center gap-0.5 py-1 text-[10.5px] font-bold cursor-pointer ${
            sheet === 'explore' ? 'text-[#E46F00]' : 'text-[#7A6E62]'
          }`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9" />
            <path d="m15.5 8.5-2 5-5 2 2-5z" />
          </svg>
          Explore
        </button>

        <Link
          to="/plan-with-experts"
          onClick={() => setSheet(null)}
          className={`flex flex-col items-center gap-0.5 py-1 text-[10.5px] font-bold ${
            isPlan ? 'text-[#E46F00]' : 'text-[#7A6E62]'
          }`}
        >
          <span className="w-11 h-11 -mt-5 rounded-[15px] grid place-items-center bg-gradient-to-br from-[#FF9A2E] to-[#E46F00] text-white shadow-[0_8px_18px_rgba(228,111,0,0.38)]">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3 14.5 9 21 9.5 16 14l1.5 6.5L12 17l-5.5 3.5L8 14 3 9.5 9.5 9z" />
            </svg>
          </span>
          Plan trip
        </Link>

        <Link
          to="/account"
          onClick={() => setSheet(null)}
          className={`flex flex-col items-center gap-0.5 py-1 text-[10.5px] font-bold ${
            isTrips && !sheet ? 'text-[#E46F00]' : 'text-[#7A6E62]'
          }`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={isTrips ? 2.4 : 2} strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="7" width="18" height="13" rx="2" />
            <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
          My trips
        </Link>

        <button
          type="button"
          onClick={() => setSheet(sheet === 'contact' ? null : 'contact')}
          className={`flex flex-col items-center gap-0.5 py-1 text-[10.5px] font-bold cursor-pointer ${
            sheet === 'contact' ? 'text-[#E46F00]' : 'text-[#7A6E62]'
          }`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a8 8 0 0 1-11.8 7L3 21l2-6A8 8 0 1 1 21 12z" />
          </svg>
          Contact
        </button>
      </nav>

      {/* Slide-up Bottom Sheet (#aSh) */}
      {sheet && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-black/50 flex items-end"
          onClick={() => setSheet(null)}
        >
          <div
            className="w-full max-h-[82vh] overflow-y-auto rounded-t-[22px] bg-white px-5 pt-2.5 pb-[max(24px,env(safe-area-inset-bottom))] text-[#2B2B2B] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-[#E5DACC] mx-auto mb-3" />
            {sheet === 'explore' ? (
              <div>
                <h3 className="font-display font-semibold text-2xl mb-3">Explore ASAP Holidays</h3>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <Link
                    to="/international-tour-packages"
                    onClick={() => setSheet(null)}
                    className="rounded-xl bg-[#FBF6EF] border border-[#F1E4D3] p-2.5 text-xs font-bold text-center"
                  >
                    International
                  </Link>
                  <Link
                    to="/india-tour-packages"
                    onClick={() => setSheet(null)}
                    className="rounded-xl bg-[#FBF6EF] border border-[#F1E4D3] p-2.5 text-xs font-bold text-center"
                  >
                    India Tours
                  </Link>
                  <Link
                    to="/honeymoon-packages"
                    onClick={() => setSheet(null)}
                    className="rounded-xl bg-[#FBF6EF] border border-[#F1E4D3] p-2.5 text-xs font-bold text-center"
                  >
                    Honeymoon
                  </Link>
                  <Link
                    to="/flights"
                    onClick={() => setSheet(null)}
                    className="rounded-xl bg-[#FBF6EF] border border-[#F1E4D3] p-2.5 text-xs font-bold text-center"
                  >
                    Flights
                  </Link>
                  <Link
                    to="/cruise-packages"
                    onClick={() => setSheet(null)}
                    className="rounded-xl bg-[#FBF6EF] border border-[#F1E4D3] p-2.5 text-xs font-bold text-center"
                  >
                    Cruise
                  </Link>
                  <Link
                    to="/visa"
                    onClick={() => setSheet(null)}
                    className="rounded-xl bg-[#FBF6EF] border border-[#F1E4D3] p-2.5 text-xs font-bold text-center"
                  >
                    Visa
                  </Link>
                </div>

                <h4 className="text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#B8893B] mb-2.5">
                  Trending Destinations
                </h4>
                <div className="grid grid-cols-2 gap-2.5">
                  {trendingDests.map((d) => (
                    <Link
                      key={d.slug}
                      to={`/${d.slug}-tour-packages`}
                      onClick={() => setSheet(null)}
                      className="relative h-28 rounded-2xl overflow-hidden text-white block"
                    >
                      <DestinationVisual src={d.image} alt={d.name} className="absolute inset-0 w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                      <div className="absolute bottom-2.5 left-3 right-3">
                        <div className="font-display font-bold text-lg leading-tight">{d.name}</div>
                        <div className="text-[11px] text-[#FFB066] font-bold">from {formatINR(d.startingPrice)}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <h3 className="font-display font-semibold text-2xl">Talk to an ASAP Expert</h3>
                <p className="text-xs text-[#6B6F78]">
                  Need a custom quote, urgent flight assistance, or visa checklist? Reach us directly.
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href="tel:+911140014001"
                    className="rounded-xl border border-[#F1E4D3] bg-[#FBF6EF] p-3 text-center text-sm font-extrabold text-[#2B2B2B]"
                  >
                    Call +91-11-40014001
                  </a>
                  <a
                    href="https://wa.me/919205129996?text=Hi%20I%20am%20looking%20for%20tour%20package"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl bg-[#25D366] p-3 text-center text-sm font-extrabold text-white"
                  >
                    WhatsApp Desk
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSheet(null);
                    onOpenInquiry('Bali', 'Request a Free Callback');
                  }}
                  className="w-full rounded-full bg-gradient-to-r from-[#FF9A2E] to-[#E46F00] py-3 text-sm font-extrabold text-white"
                >
                  Request Expert Callback →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
