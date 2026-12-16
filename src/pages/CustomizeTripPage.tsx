import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { DESTINATIONS, PACKAGES } from '../data/travelData';
import { PlanTripWizard, PlanWizardPreset } from '../components/PlanTripModal';

export function CustomizeTripPage() {
  const [searchParams] = useSearchParams();

  const preset = useMemo<PlanWizardPreset>(() => {
    const pkgSlug = searchParams.get('package');
    const pkg = pkgSlug ? PACKAGES.find((p) => p.slug === pkgSlug) : undefined;
    const rawDest = searchParams.get('d') || searchParams.get('dest') || searchParams.get('q') || pkg?.destinationSlug || '';
    const matchedDest = DESTINATIONS.find(
      (d) => d.slug.toLowerCase() === rawDest.toLowerCase() || d.name.toLowerCase() === rawDest.toLowerCase()
    );

    const occ = searchParams.get('occ') || '';
    const occMap: Record<string, string> = {
      HONEYMOON: 'Honeymoon Special',
      FAMILY: 'Family Holiday',
      FRIENDS: 'Friends & Adventure',
      COUPLE: 'Honeymoon Special',
    };

    const mParam = searchParams.get('m') || '';
    const aParam = Number(searchParams.get('a') || searchParams.get('adults') || 2);
    const cParam = Number(searchParams.get('c') || searchParams.get('children') || 0);
    const tierParam = searchParams.get('tier') || '';
    const tierMap: Record<string, string> = {
      threeStar: '3 Star',
      fourStar: '4 Star',
      fiveStar: '5 Star / Luxury',
    };

    return {
      destination: matchedDest ? matchedDest.name : rawDest || undefined,
      month: mParam || undefined,
      adults: Number.isFinite(aParam) && aParam > 0 ? aParam : 2,
      children: Number.isFinite(cParam) && cParam >= 0 ? cParam : 0,
      occasion: occMap[occ.toUpperCase()] || undefined,
      hotelTier: tierMap[tierParam] || undefined,
      packageTitle: pkg?.title,
    };
  }, [searchParams]);

  return (
    <div className="bg-[#FFF8F0] min-h-screen pb-16">
      <section className="bg-[#1E1915] text-white border-b border-white/10">
        <div className="wrap py-7 sm:py-8">
          <div className="text-xs text-white/70">
            <Link to="/" className="hover:text-[#FFB066]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">Plan with Experts</span>
          </div>
          <h1 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-white">
            Plan Your Own Trip With an ASAP Expert
          </h1>
          <p className="mt-2 text-sm text-white/80 max-w-2xl">
            Answer 6 quick questions below—our New Delhi holiday specialist will craft a bespoke itinerary with flight
            options, verified hotel tiers, and zero hidden charges.
          </p>
        </div>
      </section>

      <div className="wrap pt-8 flex flex-col items-center">
        <PlanTripWizard preset={preset} />

        {/* Direct Desk Fallback */}
        <div className="mt-8 w-full max-w-[920px] rounded-[20px] bg-white border border-[#EFE4D7] p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div>
            <div className="font-display font-bold text-xl text-[#2B2B2B]">
              Prefer to talk directly with a destination expert?
            </div>
            <p className="text-xs text-[#6B6F78] mt-0.5">
              Mon–Sun · 9:30 AM – 8:30 PM IST · Dwarka Sector-11, New Delhi
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href="tel:+911140014001"
              className="rounded-full border border-[#2B2B2B] px-4 py-2 text-xs font-bold text-[#2B2B2B] hover:bg-[#2B2B2B] hover:text-white transition-colors tabular-nums"
            >
              Call +91-11-40014001
            </a>
            <a
              href="https://wa.me/919205129996?text=Hi%20ASAP%20Holidays%2C%20I%20would%20like%20help%20planning%20my%20trip."
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#25D366] px-4 py-2 text-xs font-extrabold text-white"
            >
              WhatsApp +91-9205129996
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
