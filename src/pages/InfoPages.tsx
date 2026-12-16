import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { BLOG_ARTICLES, DESTINATIONS, GENERAL_FAQS, PACKAGES, formatINR } from '../data/travelData';
import { DestinationVisual } from '../components/DestinationVisual';
import { getSavedTrips, SavedTripRecord, saveTripRecord } from '../utils/tripsStorage';

export function BlogPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [activeSlug, setActiveSlug] = useState(slug || BLOG_ARTICLES[0].slug);

  useEffect(() => {
    if (slug && BLOG_ARTICLES.some((a) => a.slug === slug)) {
      setActiveSlug(slug);
    }
  }, [slug]);

  const activeArticle = BLOG_ARTICLES.find((a) => a.slug === activeSlug) || BLOG_ARTICLES[0];

  return (
    <div className="bg-[#FFFDFB] min-h-screen pb-16">
      <section className="bg-[#1E1915] text-white border-b border-white/10">
        <div className="wrap py-7 sm:py-8">
          <div className="text-xs text-white/70">
            <Link to="/" className="hover:text-[#FFB066]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">Travel Guides &amp; Blog</span>
          </div>
          <span className="mt-3 inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FFB066]">
            ASAP Editorial &amp; Tips
          </span>
          <h1 className="mt-1 font-display font-bold text-3xl sm:text-4xl text-white">
            Travel Guides, Seasonal Tips &amp; Visa Updates
          </h1>
          <p className="mt-2 text-sm text-white/80 max-w-2xl">
            Practical planning notes compiled by ASAP Holidays destination specialists.
          </p>
        </div>
      </section>

      <div className="wrap pt-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-5 space-y-3">
          {BLOG_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              to={`/blog/${article.slug}`}
              onClick={() => setActiveSlug(article.slug)}
              className={`block w-full rounded-[20px] border p-4 transition-colors ${
                activeSlug === article.slug
                  ? 'border-[#FF8000] bg-[#FFF8F0] shadow-xs'
                  : 'border-[#EFE4D7] bg-white hover:border-[#FFB066]'
              }`}
            >
              <div className="text-[11px] font-bold text-[#6B6F78] flex items-center gap-1.5">
                <span className="text-[#E46F00] uppercase tracking-wider">{article.category}</span>
                <span>·</span>
                <span>{article.publishedAt}</span>
                <span>·</span>
                <span>{article.readTime}</span>
              </div>
              <h2 className="mt-1.5 font-display font-bold text-lg text-[#2B2B2B]">{article.title}</h2>
              <p className="mt-1 text-xs text-[#6B6F78] line-clamp-2">{article.excerpt}</p>
            </Link>
          ))}
        </div>

        <article className="lg:col-span-7 rounded-[24px] border border-[#EFE4D7] bg-white overflow-hidden">
          <div className="h-56 overflow-hidden">
            <DestinationVisual src={activeArticle.image} alt={activeArticle.title} className="w-full h-full object-cover" eager />
          </div>
          <div className="p-6 sm:p-8">
            <div className="text-xs font-bold text-[#6B6F78] flex items-center gap-1.5">
              <span className="text-[#E46F00] uppercase tracking-wider">{activeArticle.category}</span>
              <span>·</span>
              <span>{activeArticle.publishedAt}</span>
              <span>·</span>
              <span>{activeArticle.readTime}</span>
            </div>
            <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#2B2B2B]">
              {activeArticle.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#6B6F78] leading-relaxed">{activeArticle.excerpt}</p>

            <div className="mt-6 space-y-6 border-t border-[#F0E6DA] pt-6">
              {activeArticle.sections.map((sec) => (
                <section key={sec.heading}>
                  <h3 className="font-display font-bold text-xl text-[#2B2B2B]">{sec.heading}</h3>
                  <p className="mt-1.5 text-sm text-[#6B6F78] leading-relaxed">{sec.body}</p>
                </section>
              ))}
            </div>

            {activeArticle.destinationSlug && (
              <div className="mt-8 pt-6 border-t border-[#F0E6DA] flex flex-wrap items-center justify-between gap-4">
                <span className="text-sm font-bold text-[#2B2B2B]">Ready to plan this trip?</span>
                <Link to={`/${activeArticle.destinationSlug}-tour-packages`} className="btn-o">
                  Explore Packages
                </Link>
              </div>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="bg-[#FFFDFB] min-h-screen pb-16">
      <section className="bg-[#1E1915] text-white border-b border-white/10">
        <div className="wrap py-7 sm:py-8">
          <div className="text-xs text-white/70">
            <Link to="/" className="hover:text-[#FFB066]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">About Us</span>
          </div>
          <span className="mt-3 inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FFB066]">
            VMS Travel Tech India Pvt. Ltd.
          </span>
          <h1 className="mt-1 font-display font-bold text-3xl sm:text-4xl text-white">
            About ASAP Holidays
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed max-w-3xl">
            Established in 2016 as a unit of <strong className="text-white">VMS Travel Tech India Pvt. Ltd.</strong>, ASAP
            Holidays is an IATA-accredited travel agency headquartered in Dwarka Sector-11, New Delhi.
          </p>
        </div>
      </section>

      <div className="wrap pt-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-[22px] border border-[#EFE4D7] bg-white p-6">
            <div className="font-display font-bold text-3xl text-[#E46F00] tabular-nums">Since 2016</div>
            <div className="mt-1 text-sm font-bold text-[#2B2B2B]">IATA-Accredited Operations</div>
            <p className="mt-2 text-xs text-[#6B6F78] leading-relaxed">
              Direct airline ticketing, verified global hotel contracts, and transparent ground handling across Asia,
              Europe, and India.
            </p>
          </div>
          <div className="rounded-[22px] border border-[#EFE4D7] bg-white p-6">
            <div className="font-display font-bold text-3xl text-[#E46F00] tabular-nums">4.7 / 5</div>
            <div className="mt-1 text-sm font-bold text-[#2B2B2B]">Google &amp; Holidify Rating</div>
            <p className="mt-2 text-xs text-[#6B6F78] leading-relaxed">
              Backed by hundreds of verified reviews from honeymooners, families, senior citizens, and corporate groups.
            </p>
          </div>
          <div className="rounded-[22px] border border-[#EFE4D7] bg-white p-6">
            <div className="font-display font-bold text-3xl text-[#E46F00] tabular-nums">24 / 7</div>
            <div className="mt-1 text-sm font-bold text-[#2B2B2B]">Dedicated Coordinator Desk</div>
            <p className="mt-2 text-xs text-[#6B6F78] leading-relaxed">
              Real specialists on phone and WhatsApp before, during, and after every itinerary.
            </p>
          </div>
        </div>

        <div className="rounded-[24px] border border-[#EFE4D7] bg-[#FFF8F0] p-6 sm:p-8 space-y-4 text-sm text-[#6B6F78] leading-relaxed">
          <h2 className="font-display font-bold text-2xl text-[#2B2B2B]">How We Plan Differently</h2>
          <p>
            Instead of pushing rigid fixed-departure bus tours, our specialists craft every trip around your exact
            airport of origin, preferred hotel tier, dietary needs, and sightseeing pace. Whether you want a private
            houseboat in Alleppey, an adults-only water villa in the Maldives, or a multi-country Schengen rail loop,
            every voucher and transfer is double-checked by a human coordinator.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link to="/plan-with-experts" className="btn-o">
              Plan Your Trip
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-[#2B2B2B] px-5 py-2.5 text-xs font-bold text-[#2B2B2B] hover:bg-[#2B2B2B] hover:text-white transition-colors"
            >
              Visit or Contact Delhi Office
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [destination, setDestination] = useState('Bali');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ type: 'idle' | 'loading' | 'error' | 'success'; refId?: string; msg?: string }>({
    type: 'idle',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setStatus({ type: 'error', msg: 'Please enter your name.' });
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setStatus({ type: 'error', msg: 'Please enter a valid contact phone number.' });
      return;
    }
    setStatus({ type: 'loading' });
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          destination,
          type: 'contact-page',
          details: { message },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: 'error', msg: data.error || 'Submission failed.' });
      } else {
        saveTripRecord({
          referenceId: data.referenceId,
          destination,
          type: 'Contact Desk Inquiry',
          submittedAt: data.submittedAt || new Date().toISOString(),
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          notes: message.trim(),
        });
        setStatus({ type: 'success', refId: data.referenceId });
      }
    } catch {
      setStatus({ type: 'error', msg: 'Network error. Please retry.' });
    }
  };

  return (
    <div className="bg-[#FFFDFB] min-h-screen pb-16">
      <section className="bg-[#1E1915] text-white border-b border-white/10">
        <div className="wrap py-7 sm:py-8">
          <div className="text-xs text-white/70">
            <Link to="/" className="hover:text-[#FFB066]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">Contact Us</span>
          </div>
          <span className="mt-3 inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FFB066]">
            Dwarka Sector-11 · New Delhi
          </span>
          <h1 className="mt-1 font-display font-bold text-3xl sm:text-4xl text-white">
            Contact ASAP Holidays
          </h1>
          <p className="mt-2 text-sm text-white/80">
            Speak directly with our New Delhi travel desk or send an itinerary query below.
          </p>
        </div>
      </section>

      <div className="wrap pt-8 grid grid-cols-1 lg:grid-cols-12 gap-7">
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-[22px] border border-[#EFE4D7] bg-[#FFF8F0] p-6 space-y-4">
            <h2 className="font-display font-bold text-2xl text-[#2B2B2B]">New Delhi Headquarters</h2>
            <div className="space-y-4 text-sm text-[#6B6F78]">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-[#E46F00] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-[#2B2B2B]">VMS Travel Tech India Pvt. Ltd.</div>
                  <div>Unit 203-212, Second Floor, HL Wings, Dwarka Sector-11, Pocket-04, New Delhi - 110075</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[#E46F00] shrink-0" />
                <div>
                  <a href="tel:+911140014001" className="font-bold text-[#2B2B2B] hover:text-[#E46F00] tabular-nums">
                    +91-11-40014001
                  </a>
                  <div className="text-xs text-[#6B6F78] tabular-nums">WhatsApp Desk: +91-9205129996</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#E46F00] shrink-0" />
                <div>
                  <a href="mailto:support@asapholidays.com" className="font-bold text-[#2B2B2B] hover:text-[#E46F00]">
                    support@asapholidays.com
                  </a>
                  <div className="text-xs text-[#6B6F78]">web@asapholidays.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {status.type === 'success' ? (
            <div className="rounded-[22px] border border-[#EFE4D7] bg-white p-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <h2 className="mt-3 font-display font-bold text-2xl text-[#2B2B2B]">Message Received</h2>
              <p className="mt-2 text-sm text-[#6B6F78]">
                Reference ID: <strong className="tabular-nums text-[#E46F00]">{status.refId}</strong>. Our specialist will respond shortly.
              </p>
              <button
                type="button"
                onClick={() => setStatus({ type: 'idle' })}
                className="btn-o mt-5"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="rounded-[22px] border border-[#EFE4D7] bg-white p-6 sm:p-8 space-y-4">
              <h2 className="font-display font-bold text-2xl text-[#2B2B2B]">Send Us a Message</h2>
              {status.type === 'error' && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
                  {status.msg}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#6B6F78] mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF8000]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6B6F78] mb-1.5">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF8000]"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#6B6F78] mb-1.5">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF8000]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6B6F78] mb-1.5">Topic / Destination</label>
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm bg-white outline-none focus:border-[#FF8000]"
                  >
                    {DESTINATIONS.map((d) => (
                      <option key={d.slug} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                    <option value="Visa / Flights / Cruises">Visa / Flights / Cruises</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#6B6F78] mb-1.5">Message</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share travel dates, group size, or support request..."
                  className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF8000]"
                />
              </div>
              <button
                type="submit"
                disabled={status.type === 'loading'}
                className="btn-o disabled:opacity-60"
              >
                {status.type === 'loading' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const allFaqs = [
    ...GENERAL_FAQS,
    {
      q: 'What does Reserve Now, Pay Later include?',
      a: 'With a ₹5,000 token reservation request, our specialists lock current hotel inventory and flight fare quotes for you before issuing the final booking link.',
    },
    {
      q: 'Can flights from my home city be added to any package?',
      a: 'Yes. We arrange departing flights from New Delhi, Mumbai, Bengaluru, Hyderabad, Chennai, Ahmedabad, Kolkata, and Chandigarh matched directly to your arrival transfer.',
    },
  ];

  return (
    <div className="bg-[#FFFDFB] min-h-screen pb-16">
      <section className="bg-[#1E1915] text-white border-b border-white/10">
        <div className="wrap py-7 sm:py-8">
          <div className="text-xs text-white/70">
            <Link to="/" className="hover:text-[#FFB066]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">FAQs</span>
          </div>
          <h1 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-white">
            Frequently Asked Questions
          </h1>
        </div>
      </section>

      <div className="wrap max-w-4xl pt-8">
        <div className="rounded-[24px] border border-[#EFE4D7] bg-white p-6 sm:p-8 divide-y divide-[#F0E6DA]">
          {allFaqs.map((faq, idx) => {
            const open = openIdx === idx;
            return (
              <div key={faq.q} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? null : idx)}
                  aria-expanded={open}
                  className="w-full flex items-center justify-between gap-4 text-left font-bold text-sm sm:text-base text-[#2B2B2B] cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span className="text-[#FF8000] text-xl leading-none">{open ? '−' : '+'}</span>
                </button>
                {open && <p className="mt-2 text-sm text-[#6B6F78] leading-relaxed">{faq.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [err, setErr] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setErr('');
    if (name.trim().length < 2) {
      setErr('Please enter your name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setErr('Please enter a valid 10-digit mobile number.');
      return;
    }
    try {
      localStorage.setItem('asap_user_name', name.trim());
      localStorage.setItem('asap_user_phone', phone.trim());
    } catch {
      // ignore storage errors
    }
    navigate('/account');
  };

  return (
    <div className="bg-[#FFF8F0] min-h-[75vh] py-14 px-4">
      <div className="max-w-md mx-auto rounded-[24px] border border-[#EFE4D7] bg-white p-7 sm:p-8 shadow-sm">
        <span className="asap-kick">Traveller Access</span>
        <h1 className="font-display font-bold text-3xl text-[#2B2B2B]">
          Access Your Saved Trips
        </h1>
        <p className="mt-1.5 text-xs text-[#6B6F78] leading-relaxed">
          Enter your name and mobile number to personalize your session and view your saved trip quotes on this device.
        </p>

        {err && (
          <div className="mt-4 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2 text-xs font-semibold text-red-700">
            {err}
          </div>
        )}

        <form onSubmit={handleSignIn} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#6B6F78] mb-1">Full Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rohan Sharma"
              className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF8000]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#6B6F78] mb-1">Mobile / WhatsApp Number *</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98100 00000"
              className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF8000]"
            />
          </div>
          <button type="submit" className="btn-o w-full justify-between">
            <span>Continue to My Trips</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export function MyTripsPage() {
  const navigate = useNavigate();
  const [trips, setTrips] = useState<SavedTripRecord[]>(() => getSavedTrips());
  const [userName, setUserName] = useState<string | null>(() => {
    try {
      return localStorage.getItem('asap_user_name');
    } catch {
      return null;
    }
  });

  const handleLogout = () => {
    try {
      localStorage.removeItem('asap_user_name');
      localStorage.removeItem('asap_user_phone');
    } catch {
      // ignore
    }
    setUserName(null);
    navigate('/');
  };

  return (
    <div className="bg-[#FFFDFB] min-h-screen pb-16">
      <section className="bg-[#1E1915] text-white border-b border-white/10">
        <div className="wrap py-7 sm:py-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-white/70">
              <Link to="/" className="hover:text-[#FFB066]">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-white">My Trips</span>
            </div>
            <h1 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-white">
              {userName ? `${userName}’s Saved Trips` : 'My Saved Trips & Inquiries'}
            </h1>
          </div>
          <div className="flex items-center gap-2.5">
            <Link to="/plan-with-experts" className="btn-o">
              + Plan New Trip
            </Link>
            {userName && (
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-white/25 px-4 py-2 text-xs font-bold text-white hover:bg-white hover:text-[#21242C] cursor-pointer"
              >
                Sign out
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="wrap pt-8">
        {trips.length === 0 ? (
          <div className="rounded-[24px] border border-[#EFE4D7] bg-[#FFF8F0] p-8 sm:p-12 text-center space-y-4">
            <h2 className="font-display font-bold text-2xl text-[#2B2B2B]">
              No trip briefs saved on this device yet
            </h2>
            <p className="text-sm text-[#6B6F78] max-w-md mx-auto">
              Whenever you submit a custom trip plan or request a quote, your reference ID and itinerary brief appear
              here automatically.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link to="/plan-with-experts" className="btn-o">
                Plan Your Own Trip
              </Link>
              <Link
                to="/packages"
                className="rounded-full border border-[#E9E6E2] bg-white px-5 py-2.5 text-xs font-bold text-[#2B2B2B]"
              >
                Explore Packages
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {trips.map((trip) => (
              <div
                key={trip.referenceId}
                className="rounded-[22px] border border-[#EFE4D7] bg-white p-6 flex flex-col justify-between gap-4 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-[#FFF1E3] text-[#E46F00] px-3 py-1 font-extrabold tabular-nums">
                      {trip.referenceId}
                    </span>
                    <span className="text-[#6B6F78] font-semibold">
                      {new Date(trip.submittedAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display font-bold text-2xl text-[#2B2B2B]">{trip.destination}</h2>
                  <div className="text-xs font-bold text-[#6B6F78] mt-0.5">{trip.type}</div>

                  <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-[#2B2B2B] bg-[#FFF8F0] rounded-xl p-3">
                    {trip.month && <div>When: <b>{trip.month}</b></div>}
                    {trip.duration && <div>Duration: <b>{trip.duration}</b></div>}
                    {trip.travellers && <div>Group: <b>{trip.travellers}</b></div>}
                    {trip.hotelTier && <div>Stay: <b>{trip.hotelTier}</b></div>}
                    {trip.budget && <div>Budget: <b>{trip.budget}</b></div>}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#F0E6DA]">
                  <a
                    href={`https://wa.me/919205129996?text=${encodeURIComponent(
                      `Hi ASAP Holidays! Following up on Reference ${trip.referenceId} (${trip.destination}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#25D366] px-4 py-2 text-xs font-extrabold text-white"
                  >
                    Follow Up on WhatsApp →
                  </a>
                  <button
                    type="button"
                    onClick={() => setTrips(getSavedTrips())}
                    className="text-xs font-bold text-[#6B6F78] hover:text-[#21242C]"
                  >
                    Active Desk Assigned
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function PaymentPage() {
  const [bookingRef, setBookingRef] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('5000');
  const [status, setStatus] = useState<{ type: 'idle' | 'loading' | 'error' | 'success'; refId?: string; msg?: string }>({
    type: 'idle',
  });

  const handleRequestLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setStatus({ type: 'error', msg: 'Please enter the primary traveller name.' });
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setStatus({ type: 'error', msg: 'Please enter a valid 10-digit WhatsApp/mobile number.' });
      return;
    }
    setStatus({ type: 'loading' });
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          destination: `Payment Link Request (${formatINR(Number(amount) || 5000)})`,
          type: 'online-payment-link-request',
          details: { bookingRef, amountINR: Number(amount) || 5000 },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: 'error', msg: data.error || 'Could not request payment link.' });
      } else {
        setStatus({ type: 'success', refId: data.referenceId });
      }
    } catch {
      setStatus({ type: 'error', msg: 'Network error. Please retry.' });
    }
  };

  return (
    <div className="bg-[#FFF8F0] min-h-screen pb-16">
      <section className="bg-[#1E1915] text-white border-b border-white/10">
        <div className="wrap py-7 sm:py-8">
          <div className="text-xs text-white/70">
            <Link to="/" className="hover:text-[#FFB066]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">Pay Online</span>
          </div>
          <h1 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-white">
            Pay Online · Reserve Token &amp; Booking Balance
          </h1>
          <p className="mt-2 text-sm text-white/80 max-w-2xl">
            Request your official VMS Travel Tech India Pvt. Ltd. verified payment link on WhatsApp/Email for a ₹5,000
            token hold or final trip invoice.
          </p>
        </div>
      </section>

      <div className="wrap max-w-2xl pt-8">
        {status.type === 'success' ? (
          <div className="rounded-[24px] border border-[#EFE4D7] bg-white p-8 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
            <h2 className="mt-3 font-display font-bold text-2xl text-[#2B2B2B]">Official Payment Link Requested</h2>
            <p className="mt-2 text-sm text-[#6B6F78]">
              Request Reference: <strong className="text-[#E46F00] tabular-nums">{status.refId}</strong>. Our billing
              desk will share a verified UPI/Card/NEFT invoice link for{' '}
              <strong>{formatINR(Number(amount) || 5000)}</strong> on <strong>{phone}</strong>.
            </p>
            <button
              type="button"
              onClick={() => setStatus({ type: 'idle' })}
              className="btn-o mt-5"
            >
              Submit Another Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleRequestLink} className="rounded-[24px] border border-[#EFE4D7] bg-white p-6 sm:p-8 space-y-4">
            <h2 className="font-display font-bold text-2xl text-[#2B2B2B]">Request Verified Payment Link</h2>
            {status.type === 'error' && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
                {status.msg}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#6B6F78] mb-1">Booking / Quote Reference (optional)</label>
                <input
                  type="text"
                  value={bookingRef}
                  onChange={(e) => setBookingRef(e.target.value)}
                  placeholder="e.g. ASAP-482190"
                  className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF8000]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#6B6F78] mb-1">Amount (INR) *</label>
                <input
                  type="number"
                  min={1000}
                  step={500}
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm font-bold outline-none focus:border-[#FF8000]"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#6B6F78] mb-1">Traveller Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Primary guest name"
                  className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF8000]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#6B6F78] mb-1">WhatsApp / Mobile *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98100 00000"
                  className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF8000]"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={status.type === 'loading'}
              className="btn-o disabled:opacity-60"
            >
              {status.type === 'loading' ? 'Requesting...' : 'Send Me Official Payment Link'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function SitemapPage() {
  return (
    <div className="bg-[#FFFDFB] min-h-screen pb-16">
      <section className="bg-[#1E1915] text-white border-b border-white/10">
        <div className="wrap py-7 sm:py-8">
          <div className="text-xs text-white/70">
            <Link to="/" className="hover:text-[#FFB066]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">Sitemap</span>
          </div>
          <h1 className="mt-2 font-display font-bold text-3xl sm:text-4xl text-white">ASAP Holidays Sitemap</h1>
        </div>
      </section>

      <div className="wrap pt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="font-display font-bold text-xl text-[#2B2B2B] mb-3">Main Pages &amp; Services</h2>
          <ul className="space-y-2 text-sm text-[#6B6F78]">
            <li><Link to="/" className="hover:text-[#E46F00]">Home</Link></li>
            <li><Link to="/international-tour-packages" className="hover:text-[#E46F00]">International Tour Packages</Link></li>
            <li><Link to="/india-tour-packages" className="hover:text-[#E46F00]">India Tour Packages</Link></li>
            <li><Link to="/honeymoon-packages" className="hover:text-[#E46F00]">Honeymoon Packages</Link></li>
            <li><Link to="/luxury-tour-packages" className="hover:text-[#E46F00]">Luxury Tour Packages</Link></li>
            <li><Link to="/weekend-getaways" className="hover:text-[#E46F00]">Weekend Getaways</Link></li>
            <li><Link to="/plan-with-experts" className="hover:text-[#E46F00]">Plan with Experts</Link></li>
            <li><Link to="/flights" className="hover:text-[#E46F00]">Flights</Link></li>
            <li><Link to="/cruise-packages" className="hover:text-[#E46F00]">Cruise Packages</Link></li>
            <li><Link to="/visa" className="hover:text-[#E46F00]">Visa Assistance</Link></li>
            <li><Link to="/blog" className="hover:text-[#E46F00]">Travel Blog</Link></li>
            <li><Link to="/about" className="hover:text-[#E46F00]">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-[#E46F00]">Contact Us</Link></li>
            <li><Link to="/faq" className="hover:text-[#E46F00]">FAQs</Link></li>
            <li><Link to="/pay-online" className="hover:text-[#E46F00]">Pay Online</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-display font-bold text-xl text-[#2B2B2B] mb-3">Destination Tour Packages</h2>
          <ul className="space-y-2 text-sm text-[#6B6F78]">
            {DESTINATIONS.map((d) => (
              <li key={d.slug}>
                <Link to={`/${d.slug}-tour-packages`} className="hover:text-[#E46F00]">
                  {d.name} Tour Packages ({d.country})
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display font-bold text-xl text-[#2B2B2B] mb-3">Featured Itineraries</h2>
          <ul className="space-y-2 text-sm text-[#6B6F78]">
            {PACKAGES.map((p) => (
              <li key={p.slug}>
                <Link to={`/packages/${p.slug}`} className="hover:text-[#E46F00]">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function LegalPage({ mode }: { mode: 'terms' | 'privacy' }) {
  const isTerms = mode === 'terms';
  return (
    <div className="bg-[#FFF8F0] min-h-screen pb-16">
      <div className="wrap max-w-4xl pt-10">
        <div className="rounded-[24px] border border-[#EFE4D7] bg-white p-6 sm:p-10 space-y-5 text-sm text-[#6B6F78] leading-relaxed">
          <div className="text-xs font-semibold text-[#6B6F78]">
            <Link to="/" className="hover:text-[#E46F00]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#2B2B2B]">{isTerms ? 'Terms & Conditions' : 'Privacy & Refund Policy'}</span>
          </div>
          <h1 className="font-display font-bold text-3xl text-[#2B2B2B]">
            {isTerms ? 'Terms & Conditions' : 'Privacy & Refund Policy'}
          </h1>
          <p>
            ASAP Holidays operates as a unit of <strong className="text-[#2B2B2B]">VMS Travel Tech India Pvt. Ltd.</strong>{' '}
            (Unit 203-212, HL Wings, Dwarka Sector-11, New Delhi - 110075).
          </p>
          {isTerms ? (
            <>
              <h2 className="font-display font-bold text-lg text-[#2B2B2B]">1. Bookings, Pricing &amp; Confirmation</h2>
              <p>
                All itinerary prices shown on this platform are starting per-person estimates subject to airline fare
                class, hotel room availability, and seasonal supplements until confirmed by final booking voucher.
              </p>
              <h2 className="font-display font-bold text-lg text-[#2B2B2B]">2. Passports, Visas &amp; Entry Compliance</h2>
              <p>
                Travellers must hold a passport valid for at least 6 months from the scheduled date of return. Visa
                approvals remain at the sole discretion of the respective consulate or embassy.
              </p>
            </>
          ) : (
            <>
              <h2 className="font-display font-bold text-lg text-[#2B2B2B]">1. Traveller Information &amp; Data Protection</h2>
              <p>
                Contact details, passport scans, and travel preferences shared with ASAP Holidays are used solely to
                process airline tickets, hotel reservations, cruise cabins, and visa applications.
              </p>
              <h2 className="font-display font-bold text-lg text-[#2B2B2B]">2. Cancellations &amp; Refunds</h2>
              <p>
                Refund eligibility follows airline fare rules, hotel cancellation windows, and supplier terms stated on
                your official quotation and booking invoice.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="bg-[#FFF8F0] min-h-[70vh] py-20 px-4 text-center">
      <div className="max-w-xl mx-auto rounded-[24px] bg-white border border-[#EFE4D7] p-8 sm:p-10 shadow-sm">
        <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E46F00]">404 · Route Not Found</div>
        <h1 className="mt-2 font-display font-bold text-3xl text-[#2B2B2B]">Page Not Found</h1>
        <p className="mt-2 text-sm text-[#6B6F78]">
          The travel page you requested could not be found. Return home or browse our custom holiday packages.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/" className="rounded-full border border-[#2B2B2B] px-5 py-2.5 text-xs font-bold text-[#2B2B2B]">
            Go Home
          </Link>
          <Link to="/packages" className="btn-o">
            Browse Holidays
          </Link>
        </div>
      </div>
    </div>
  );
}
