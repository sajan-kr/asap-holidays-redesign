import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Anchor, Check } from 'lucide-react';
import { CRUISES, formatINR } from '../data/travelData';
import { DestinationVisual } from '../components/DestinationVisual';

interface CruisesPageProps {
  onOpenInquiry: (destination?: string, title?: string) => void;
}

export function CruisesPage({ onOpenInquiry }: CruisesPageProps) {
  const [selectedCabins, setSelectedCabins] = useState<Record<string, number>>({});

  return (
    <div className="bg-[#FFFDFB] min-h-screen pb-16">
      <section className="bg-[#1E1915] text-white border-b border-white/10">
        <div className="wrap py-7 sm:py-8">
          <div className="text-xs text-white/70">
            <Link to="/" className="hover:text-[#FFB066]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">Cruise Packages</span>
          </div>
          <span className="mt-3 inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FFB066]">
            Ocean Sailings &amp; Cabin Holds
          </span>
          <h1 className="mt-1 font-display font-bold text-3xl sm:text-4xl text-white">
            Cruise Holidays &amp; Ocean Sailings
          </h1>
          <p className="mt-2 text-sm text-white/80 max-w-2xl">
            Compare stateroom categories aboard Genting Dream Singapore, Arabian Gulf sailings from Dubai, and domestic
            Cordelia voyages—bundled seamlessly with port transfers and pre-cruise hotels.
          </p>
        </div>
      </section>

      <div className="wrap pt-8 space-y-7">
        {CRUISES.map((cruise) => {
          const activeIdx = selectedCabins[cruise.id] ?? 0;
          const activeCabin = cruise.cabins[activeIdx];

          return (
            <article
              key={cruise.id}
              className="overflow-hidden rounded-[22px] border border-[#EFE4D7] bg-white grid grid-cols-1 lg:grid-cols-12 shadow-[0_14px_30px_-24px_rgba(90,45,10,0.45)]"
            >
              <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-[#FFF8F0]">
                <DestinationVisual
                  src={cruise.image}
                  alt={cruise.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#E46F00]">
                    <Anchor className="h-3.5 w-3.5" />
                    <span>{cruise.cruiseLine}</span>
                    <span className="text-[#E9E6E2]">·</span>
                    <span className="text-[#6B6F78]">{cruise.duration}</span>
                  </div>
                  <h2 className="mt-2 font-display font-bold text-2xl sm:text-[26px] text-[#2B2B2B]">
                    {cruise.name}
                  </h2>
                  <p className="mt-1 text-sm text-[#6B6F78]">
                    Route: <span className="font-semibold text-[#2B2B2B]">{cruise.route}</span> · Departs{' '}
                    {cruise.departurePort}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {cruise.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-[#2B2B2B]">
                        <Check className="h-4 w-4 text-[#FF8000] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Cabin Tier Selector */}
                  <div className="mt-5">
                    <div className="text-xs font-bold text-[#6B6F78] mb-2">Select Cabin Category</div>
                    <div className="flex flex-wrap gap-2">
                      {cruise.cabins.map((cab, idx) => (
                        <button
                          key={cab.tier}
                          type="button"
                          onClick={() => setSelectedCabins((prev) => ({ ...prev, [cruise.id]: idx }))}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                            activeIdx === idx
                              ? 'border-[#FF8000] bg-[#FF8000] text-white'
                              : 'border-[#E9E6E2] bg-white text-[#2B2B2B] hover:border-[#FFB066]'
                          }`}
                        >
                          {cab.tier}
                        </button>
                      ))}
                    </div>
                    <p className="mt-2 text-xs text-[#6B6F78]">{activeCabin.perks}</p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-dashed border-[#EEDCCB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#6B6F78]">{activeCabin.tier} · Starting fare</div>
                    <div className="text-2xl font-extrabold text-[#2B2B2B] tabular-nums font-display">
                      {formatINR(activeCabin.price)}
                      <span className="ml-1 text-xs font-normal text-[#6B6F78]">/ person</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenInquiry(
                        cruise.name,
                        `Cruise Quote: ${cruise.name} (${activeCabin.tier})`
                      )
                    }
                    className="btn-o"
                  >
                    Check Sailing Dates &amp; Hold Cabin
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
