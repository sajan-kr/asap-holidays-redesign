import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { DESTINATIONS, PACKAGES, RegionType, formatINR } from '../data/travelData';
import { DestinationVisual } from '../components/DestinationVisual';
import { PackageCard } from '../components/PackageCard';

interface DestinationsPageProps {
  onOpenInquiry: (destination?: string, title?: string) => void;
}

export function DestinationsPage({ onOpenInquiry }: DestinationsPageProps) {
  const { slug } = useParams<{ slug?: string }>();
  const [regionFilter, setRegionFilter] = useState<'All' | RegionType>('All');

  if (slug) {
    const dest = DESTINATIONS.find((d) => d.slug === slug);
    if (!dest) {
      return (
        <div className="bg-[#FFF8F0] min-h-[70vh] py-20 px-4 text-center">
          <div className="max-w-xl mx-auto rounded-[24px] bg-white border border-[#EFE4D7] p-8">
            <h1 className="font-display font-bold text-3xl text-[#2B2B2B]">Destination Not Found</h1>
            <p className="mt-2 text-sm text-[#6B6F78]">
              Explore our domestic and international destinations or plan a custom route with our travel desk.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/destinations" className="btn-o">
                All Destinations
              </Link>
              <Link
                to="/plan-with-experts"
                className="rounded-full border border-[#E9E6E2] px-5 py-2.5 text-xs font-bold text-[#2B2B2B]"
              >
                Custom Trip Planner
              </Link>
            </div>
          </div>
        </div>
      );
    }

    const relatedPackages = PACKAGES.filter((p) => p.destinationSlug === dest.slug);

    return (
      <div className="bg-[#FFFDFB] pb-16">
        <section className="bg-[#1E1915] text-white">
          <div className="wrap py-7 sm:py-8">
            <div className="text-xs text-white/70">
              <Link to="/" className="hover:text-[#FFB066]">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link to="/destinations" className="hover:text-[#FFB066]">
                Destinations
              </Link>
              <span className="mx-2">/</span>
              <span className="text-white">{dest.name}</span>
            </div>

            <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FFB066]">
                  {dest.region} · {dest.kicker}
                </div>
                <h1 className="mt-1.5 font-display font-bold text-3xl sm:text-4xl text-white">
                  {dest.name} Holidays ({dest.country})
                </h1>
                <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
                  {dest.description}
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-white/15 pt-5 text-xs">
                  <div>
                    <div className="text-white/60 uppercase tracking-wider">Best Season</div>
                    <div className="mt-1 font-bold text-white">{dest.bestTime}</div>
                  </div>
                  <div>
                    <div className="text-white/60 uppercase tracking-wider">Ideal Stay</div>
                    <div className="mt-1 font-bold text-white">{dest.idealDuration}</div>
                  </div>
                  <div>
                    <div className="text-white/60 uppercase tracking-wider">Visa &amp; Entry</div>
                    <div className="mt-1 font-bold text-[#5EE88E]">{dest.visaSummary}</div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to={`/${dest.slug}-tour-packages`} className="btn-o">
                    View {dest.name} Packages
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenInquiry(dest.name, `${dest.name} Expert Consultation`)}
                    className="rounded-full border border-white/25 bg-white/10 hover:bg-white hover:text-[#21242C] px-5 py-2.5 text-xs font-bold text-white transition-colors cursor-pointer"
                  >
                    Speak With {dest.name} Expert
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/15">
                  <DestinationVisual src={dest.image} alt={dest.name} className="w-full h-full object-cover" eager />
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="wrap pt-10 space-y-10">
          <div className="rounded-[22px] border border-[#EFE4D7] bg-white p-6">
            <h2 className="font-display font-bold text-2xl text-[#2B2B2B]">Top Experiences in {dest.name}</h2>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {dest.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-[#2B2B2B]">
                  <span className="text-[#FF8000] font-bold mt-0.5">✓</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="asap-stl mb-5">
              {relatedPackages.length > 0 ? `${dest.name} Holiday Packages` : `Build Your ${dest.name} Itinerary`}
            </h2>
            {relatedPackages.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {relatedPackages.map((pkg) => (
                  <PackageCard key={pkg.slug} pkg={pkg} onOpenInquiry={onOpenInquiry} />
                ))}
              </div>
            ) : (
              <div className="rounded-[22px] border border-[#EFE4D7] bg-[#FFF8F0] p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display font-bold text-xl text-[#2B2B2B]">
                    Tailor-made {dest.name} itineraries starting from {formatINR(dest.startingPrice)} / person
                  </h3>
                  <p className="mt-1 text-sm text-[#6B6F78]">
                    Configure hotel star rating, private transfers, and sightseeing in under 60 seconds.
                  </p>
                </div>
                <Link to={`/plan-with-experts?dest=${dest.slug}`} className="btn-o shrink-0">
                  Customise {dest.name}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  const visibleDestinations =
    regionFilter === 'All' ? DESTINATIONS : DESTINATIONS.filter((d) => d.region === regionFilter);

  return (
    <div className="bg-[#FFFDFB] min-h-screen pb-16">
      <section className="bg-[#1E1915] text-white border-b border-white/10">
        <div className="wrap py-7 sm:py-8">
          <div className="text-xs text-white/70">
            <Link to="/" className="hover:text-[#FFB066]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">Destinations</span>
          </div>
          <div className="mt-3 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FFB066]">
                19 Curated Regions
              </span>
              <h1 className="mt-1 font-display font-bold text-3xl sm:text-4xl text-white">
                Explore All Destinations
              </h1>
              <p className="mt-2 text-sm text-white/75">
                Seasonal advice, visa guidelines, and tailor-made starting rates across India and worldwide.
              </p>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-white/10 p-1 self-start sm:self-auto border border-white/15">
              {(['All', 'International', 'Domestic'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setRegionFilter(tab)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    regionFilter === tab ? 'bg-[#FF8000] text-white' : 'text-white/80 hover:text-white'
                  }`}
                >
                  {tab === 'Domestic' ? 'India' : tab}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="wrap pt-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {visibleDestinations.map((dest) => (
            <Link
              key={dest.slug}
              to={`/${dest.slug}-tour-packages`}
              className="card2 group"
            >
              <div className="ph2">
                <DestinationVisual
                  src={dest.image}
                  alt={`${dest.name} tour packages`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="tg">{dest.kicker}</span>
                <span className="nt">{dest.idealDuration}</span>
                <div className="pt">
                  <small>Starting from</small>
                  <b>
                    {formatINR(dest.startingPrice)} <span>/ pax</span>
                  </b>
                </div>
              </div>
              <div className="b2">
                <div className="loc">
                  {dest.region === 'Domestic' ? 'India' : dest.country}
                </div>
                <h3>{dest.name} Tour Packages</h3>
                <div className="row">
                  <small>
                    <b>{dest.bestTime}</b>
                    {dest.visaSummary}
                  </small>
                  <span className="btn-o">Explore</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
