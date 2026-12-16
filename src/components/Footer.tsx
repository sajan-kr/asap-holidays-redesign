import { useState } from 'react';
import { Link } from 'react-router-dom';
import { DESTINATIONS } from '../data/travelData';
import { BrandWordmark, IataLogo } from './Header';
import logo from "../assets/images/logo.png";

export function Footer() {
  const [tab, setTab] = useState<'int' | 'dom' | 'hon'>('int');

  const intlDests = DESTINATIONS.filter((d) => d.region === 'International');
  const domDests = DESTINATIONS.filter((d) => d.region === 'Domestic');
  const honSlugs = ['maldives', 'bali', 'kashmir', 'kerala', 'thailand', 'malaysia', 'singapore', 'dubai'];
  const honDests = honSlugs
    .map((s) => DESTINATIONS.find((d) => d.slug === s))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  return (
    <footer className="relative bg-[#1E1E1E] text-[#CFC7BD] text-sm pt-8 pb-16 md:pb-5 border-t border-white/10 overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(800px 300px at 85% 0%, rgba(255,128,0,0.12), transparent 60%)',
        }}
      />

      <div className="wrap relative z-10">
        {/* Compact Pre-footer CTA Banner */}
        <div
          className="relative mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl px-5 sm:px-6 py-4 text-white overflow-hidden"
          style={{
            background: 'linear-gradient(120deg, #FF9A2E, #FF8000 55%, #D96500)',
            boxShadow: '0 18px 34px -20px rgba(255,128,0,0.65)',
          }}
        >
          <div>
            <small className="block text-[10.5px] font-bold tracking-[0.12em] uppercase opacity-90">
              Your next holiday starts here
            </small>
            <h3 className="mt-0.5 font-display font-bold text-xl sm:text-2xl leading-tight text-white">
              Not sure where to go? <em className="italic font-semibold text-[#2B2B2B]">Ask an expert.</em>
            </h3>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/plan-with-experts"
              className="inline-flex items-center gap-2 h-10 rounded-full bg-[#2B2B2B] text-white pl-4 pr-1.5 font-bold text-[13px] hover:-translate-y-0.5 transition-transform whitespace-nowrap"
            >
              <span>Plan with Experts</span>
              <i className="not-italic h-7 w-7 rounded-full bg-[#FF8000] grid place-items-center text-white text-xs">→</i>
            </Link>
            <a
              href="tel:+911140014001"
              className="inline-flex items-center gap-2 h-10 rounded-full bg-white text-[#2B2B2B] px-4 font-bold text-[13px] hover:-translate-y-0.5 transition-transform tabular-nums whitespace-nowrap"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FF8000" strokeWidth="2.2">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
              </svg>
              +91-11-40014001
            </a>
          </div>
        </div>

        {/* 4-Column Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 pb-6 border-b border-white/10">
          {/* Column 1: Brand + IATA + Rating */}
          <div className="lg:col-span-4 space-y-3">
            <Link
              to="/"
              aria-label="ASAP Holidays home"
              className="shrink-0"
            >
              <img
                src={logo}
                alt="ASAP Holidays"
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-[#B9B0A5] max-w-sm leading-relaxed text-[13px]">
              Customised holiday tour packages across India, Bali, Maldives, Dubai, Thailand, Singapore &amp; Europe since 2016.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1">
                <span className="grid place-items-center bg-white rounded px-1.5 py-0.5">
                  <IataLogo className="h-[15px] w-auto block" />
                </span>
                <span className="text-white font-bold text-[11.5px]">IATA Accredited</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs">
                <b className="text-base font-extrabold text-white">4.7</b>
                <span className="text-[#FBBC04]">★★★★★</span>
                <small className="text-[#9D958B] text-[11px]">382 Google reviews</small>
              </span>
            </div>
            <div className="flex gap-2 pt-0.5">
              <a
                href="https://www.instagram.com/asapholidays/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="h-8 w-8 rounded-lg grid place-items-center bg-white/5 border border-white/10 text-white hover:bg-[#FF8000] hover:border-transparent transition-all"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/asapholidays/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="h-8 w-8 rounded-lg grid place-items-center bg-white/5 border border-white/10 text-white hover:bg-[#FF8000] hover:border-transparent transition-all"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href="https://wa.me/919205129996"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="h-8 w-8 rounded-lg grid place-items-center bg-white/5 border border-white/10 text-white hover:bg-[#25D366] hover:border-transparent transition-all"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 21l1.7-5A9 9 0 1 1 8 19.3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Company */}
          <div className="lg:col-span-2">
            <h4 className="mb-3 text-[11px] font-bold tracking-[0.12em] uppercase text-[#FFB347]">Company</h4>
            <ul className="space-y-2 text-[13px]">
              <li><Link to="/about" className="text-[#E9E2D9] hover:text-[#FF9A2E] transition-colors">About us</Link></li>
              <li><Link to="/blog" className="text-[#E9E2D9] hover:text-[#FF9A2E] transition-colors">Travel Blog</Link></li>
              <li><Link to="/sitemap" className="text-[#E9E2D9] hover:text-[#FF9A2E] transition-colors">Site map</Link></li>
              <li><Link to="/terms-and-conditions" className="text-[#E9E2D9] hover:text-[#FF9A2E] transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link to="/privacy-policy" className="text-[#E9E2D9] hover:text-[#FF9A2E] transition-colors">Privacy &amp; Refund Policy</Link></li>
            </ul>
          </div>

          {/* Column 3: Packages & Help */}
          <div className="lg:col-span-2">
            <h4 className="mb-3 text-[11px] font-bold tracking-[0.12em] uppercase text-[#FFB347]">Help &amp; Services</h4>
            <ul className="space-y-2 text-[13px]">
              <li><Link to="/contact" className="text-[#E9E2D9] hover:text-[#FF9A2E] transition-colors">Contact us</Link></li>
              <li><Link to="/faq" className="text-[#E9E2D9] hover:text-[#FF9A2E] transition-colors">FAQs</Link></li>
              <li><Link to="/pay-online" className="text-[#E9E2D9] hover:text-[#FF9A2E] transition-colors">Pay online</Link></li>
              <li><Link to="/luxury-tour-packages" className="text-[#E9E2D9] hover:text-[#FF9A2E] transition-colors">Luxury Packages</Link></li>
              <li><Link to="/weekend-getaways" className="text-[#E9E2D9] hover:text-[#FF9A2E] transition-colors">Weekend Getaways</Link></li>
              <li><Link to="/visa" className="text-[#E9E2D9] hover:text-[#FF9A2E] transition-colors">Visa Assistance</Link></li>
              <li><Link to="/flights" className="text-[#E9E2D9] hover:text-[#FF9A2E] transition-colors">Flights</Link></li>
              <li><Link to="/cruise-packages" className="text-[#E9E2D9] hover:text-[#FF9A2E] transition-colors">Cruise Packages</Link></li>
            </ul>
          </div>

          {/* Column 4: Talk to us */}
          <div className="lg:col-span-4 space-y-2.5">
            <h4 className="mb-3 text-[11px] font-bold tracking-[0.12em] uppercase text-[#FFB347]">Talk to us</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              <a href="tel:+911140014001" className="flex items-center gap-2.5 text-white font-bold hover:text-[#FF9A2E] tabular-nums text-[13px]">
                <span className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#FFB347] to-[#FF8000] grid place-items-center shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                  </svg>
                </span>
                <span>
                  <small className="block text-[9.5px] font-semibold uppercase tracking-[0.08em] text-[#9D958B]">Call Travel Desk</small>
                  +91-11-40014001
                </span>
              </a>

              <a
                href="https://wa.me/919205129996?text=Hi%20I%20am%20looking%20for%20tour%20package"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-white font-bold hover:text-[#FF9A2E] tabular-nums text-[13px]"
              >
                <span className="h-8 w-8 rounded-lg bg-[#1EA952] grid place-items-center shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 21l1.7-5A9 9 0 1 1 8 19.3z" />
                  </svg>
                </span>
                <span>
                  <small className="block text-[9.5px] font-semibold uppercase tracking-[0.08em] text-[#9D958B]">WhatsApp Specialist</small>
                  +91-9205129996
                </span>
              </a>
            </div>

            <a href="mailto:support@asapholidays.com" className="flex items-center gap-2.5 text-white font-bold hover:text-[#FF9A2E] text-[13px]">
              <span className="h-8 w-8 rounded-lg bg-white/10 grid place-items-center shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </span>
              <span>
                <small className="block text-[9.5px] font-semibold uppercase tracking-[0.08em] text-[#9D958B]">Email Support</small>
                support@asapholidays.com
              </span>
            </a>

            <p className="flex items-start gap-2.5 text-xs text-[#B9B0A5] leading-relaxed">
              <span className="h-8 w-8 rounded-lg bg-white/10 grid place-items-center shrink-0">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              Unit 203-212, Second Floor, HL Wings, Dwarka Sector-11, Pocket-04, New Delhi - 110075
            </p>
          </div>
        </div>

        {/* Popular Destination Links Tabs */}
        <div className="py-4 border-b border-white/10">
          <div className="inline-flex gap-1 bg-white/5 rounded-full p-1 mb-3 flex-wrap">
            <button
              type="button"
              onClick={() => setTab('int')}
              className={`rounded-full px-3.5 py-1 text-xs font-bold transition-colors cursor-pointer ${tab === 'int' ? 'bg-gradient-to-r from-[#FFB347] to-[#FF8000] text-white' : 'text-[#CFC7BD] hover:text-white'
                }`}
            >
              International Tour Packages
            </button>
            <button
              type="button"
              onClick={() => setTab('dom')}
              className={`rounded-full px-3.5 py-1 text-xs font-bold transition-colors cursor-pointer ${tab === 'dom' ? 'bg-gradient-to-r from-[#FFB347] to-[#FF8000] text-white' : 'text-[#CFC7BD] hover:text-white'
                }`}
            >
              India Tour Packages
            </button>
            <button
              type="button"
              onClick={() => setTab('hon')}
              className={`rounded-full px-3.5 py-1 text-xs font-bold transition-colors cursor-pointer ${tab === 'hon' ? 'bg-gradient-to-r from-[#FFB347] to-[#FF8000] text-white' : 'text-[#CFC7BD] hover:text-white'
                }`}
            >
              Honeymoon Packages
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {tab === 'int' &&
              intlDests.map((d) => (
                <Link
                  key={d.slug}
                  to={`/${d.slug}-tour-packages`}
                  className="px-3 py-1 rounded-full border border-white/15 text-[#E9E2D9] text-xs font-medium hover:border-[#FF8000] hover:text-white hover:bg-[#FF8000]/15 transition-colors"
                >
                  {d.name} Tour Packages
                </Link>
              ))}
            {tab === 'dom' &&
              domDests.map((d) => (
                <Link
                  key={d.slug}
                  to={`/${d.slug}-tour-packages`}
                  className="px-3 py-1 rounded-full border border-white/15 text-[#E9E2D9] text-xs font-medium hover:border-[#FF8000] hover:text-white hover:bg-[#FF8000]/15 transition-colors"
                >
                  {d.name} Tour Packages
                </Link>
              ))}
            {tab === 'hon' &&
              honDests.map((d) => (
                <Link
                  key={d.slug}
                  to={`/${d.slug}-tour-packages?style=COUPLE`}
                  className="px-3 py-1 rounded-full border border-white/15 text-[#E9E2D9] text-xs font-medium hover:border-[#FF8000] hover:text-white hover:bg-[#FF8000]/15 transition-colors"
                >
                  {d.name} Honeymoon Packages
                </Link>
              ))}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3.5 text-[11.5px] text-[#8F877D]">
          <span>
            ASAP Holidays — A unit of <b className="text-[#FF8000]">VMS Travel Tech India Private Ltd.</b> © 2026 · All rights reserved.
          </span>
          <span>Sample rates, ratings &amp; offers shown for demo preview · IATA Accredited · New Delhi, India</span>
        </div>
      </div>
    </footer>
  );
}
