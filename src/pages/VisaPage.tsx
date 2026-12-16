import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Clock, FileCheck2, ShieldCheck } from 'lucide-react';
import { VISA_COUNTRIES, formatINR } from '../data/travelData';

interface VisaPageProps {
  onOpenInquiry: (destination?: string, title?: string) => void;
}

export function VisaPage({ onOpenInquiry }: VisaPageProps) {
  const [selectedSlug, setSelectedSlug] = useState(VISA_COUNTRIES[0].slug);
  const activeVisa = VISA_COUNTRIES.find((v) => v.slug === selectedSlug) || VISA_COUNTRIES[0];

  return (
    <div className="bg-[#FFFDFB] min-h-screen pb-16">
      <section className="bg-[#1E1915] text-white border-b border-white/10">
        <div className="wrap py-7 sm:py-8">
          <div className="text-xs text-white/70">
            <Link to="/" className="hover:text-[#FFB066]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">Visa Assistance</span>
          </div>
          <span className="mt-3 inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FFB066]">
            Authorised Documentation Desk
          </span>
          <h1 className="mt-1 font-display font-bold text-3xl sm:text-4xl text-white">
            Visa Assistance &amp; Documentation Desk
          </h1>
          <p className="mt-2 text-sm text-white/80 max-w-2xl">
            Check processing timelines, validity, and exact document checklists for Indian passport holders—with
            application filing and VFS preparation managed by our New Delhi visa team.
          </p>
        </div>
      </section>

      <div className="wrap pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Country selector sidebar */}
          <div className="lg:col-span-4 rounded-[22px] border border-[#EFE4D7] bg-white p-3 space-y-1">
            {VISA_COUNTRIES.map((country) => (
              <button
                key={country.slug}
                type="button"
                onClick={() => setSelectedSlug(country.slug)}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition-colors cursor-pointer ${
                  selectedSlug === country.slug
                    ? 'bg-[#FF8000] text-white font-bold'
                    : 'text-[#2B2B2B] hover:bg-[#FFF8F0] font-semibold'
                }`}
              >
                <span>{country.country}</span>
                <span
                  className={`text-xs tabular-nums ${
                    selectedSlug === country.slug ? 'text-white' : 'text-[#E46F00]'
                  }`}
                >
                  {country.startingFee === 0 ? 'On Arrival' : formatINR(country.startingFee)}
                </span>
              </button>
            ))}
          </div>

          {/* Visa Details Panel */}
          <div className="lg:col-span-8 rounded-[22px] border border-[#EFE4D7] bg-white p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#F2E6D8]">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#E46F00]">
                  {activeVisa.entryType}
                </div>
                <h2 className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[#2B2B2B]">
                  {activeVisa.country} Tourist Visa
                </h2>
                <p className="mt-1 text-sm text-[#6B6F78]">{activeVisa.visaType}</p>
              </div>
              <div className="text-left sm:text-right">
                <div className="text-xs text-[#6B6F78]">Assistance / Govt. Fee From</div>
                <div className="text-2xl font-extrabold text-[#2B2B2B] tabular-nums font-display">
                  {activeVisa.startingFee === 0 ? 'Visa on Arrival' : formatINR(activeVisa.startingFee)}
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-[#FFF8F0] border border-[#EFE0CF] p-4">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#6B6F78]">
                  <Clock className="h-3.5 w-3.5 text-[#E46F00]" />
                  <span>Processing Time</span>
                </div>
                <div className="mt-1 text-sm font-bold text-[#2B2B2B]">{activeVisa.processingTime}</div>
              </div>
              <div className="rounded-2xl bg-[#FFF8F0] border border-[#EFE0CF] p-4">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#6B6F78]">
                  <FileCheck2 className="h-3.5 w-3.5 text-[#E46F00]" />
                  <span>Validity</span>
                </div>
                <div className="mt-1 text-sm font-bold text-[#2B2B2B]">{activeVisa.validity}</div>
              </div>
              <div className="rounded-2xl bg-[#FFF8F0] border border-[#EFE0CF] p-4">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#6B6F78]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#E46F00]" />
                  <span>Stay Limit</span>
                </div>
                <div className="mt-1 text-sm font-bold text-[#2B2B2B]">{activeVisa.stayLimit}</div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-display font-bold text-xl text-[#2B2B2B]">Required Document Checklist</h3>
              <ul className="mt-3 space-y-2.5">
                {activeVisa.documents.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5 text-sm text-[#2B2B2B]">
                    <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-5 rounded-xl bg-[#FFF5EB] border border-[#F0D9C0] px-4 py-3 text-xs sm:text-sm text-[#2B2B2B]">
              <strong className="text-[#E46F00]">Specialist Note:</strong> {activeVisa.notes}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenInquiry(activeVisa.country, `${activeVisa.country} Visa Application Assistance`)
                }
                className="btn-o"
              >
                Apply With Visa Expert
              </button>
              <Link
                to="/packages"
                className="rounded-full border border-[#E9E6E2] px-5 py-2.5 text-xs font-bold text-[#2B2B2B] hover:border-[#FF8000]"
              >
                View Holiday Packages
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
