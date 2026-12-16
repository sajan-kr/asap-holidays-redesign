import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, CheckCircle2, Plane } from 'lucide-react';
import { saveTripRecord } from '../utils/tripsStorage';

type TripType = 'Round-Trip' | 'One-Way' | 'Multi-City';
type FareCategory = 'Regular Fare' | 'Student Fare' | 'Senior Citizen' | 'Armed Forces';

const POPULAR_AIRPORTS = [
  'New Delhi (DEL)',
  'Mumbai (BOM)',
  'Bengaluru (BLR)',
  'Hyderabad (HYD)',
  'Dubai (DXB)',
  'Bali Denpasar (DPS)',
  'Malé (MLE)',
  'Singapore (SIN)',
  'Bangkok (BKK)',
  'Srinagar (SXR)',
  'Leh (IXL)',
  'London (LHR)',
  'Tokyo (NRT)',
];

export function FlightsPage() {
  const [tripType, setTripType] = useState<TripType>('Round-Trip');
  const [origin, setOrigin] = useState('New Delhi (DEL)');
  const [destination, setDestination] = useState('Bali Denpasar (DPS)');
  const [departDate, setDepartDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState('2 Adults');
  const [cabin, setCabin] = useState('Economy');
  const [fareCategory, setFareCategory] = useState<FareCategory>('Regular Fare');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{
    type: 'idle' | 'loading' | 'error' | 'success';
    msg?: string;
    refId?: string;
  }>({
    type: 'idle',
  });

  const swapCities = () => {
    setOrigin(destination);
    setDestination(origin);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setStatus({ type: 'error', msg: 'Please enter passenger or contact name.' });
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setStatus({ type: 'error', msg: 'Please enter a valid phone or WhatsApp number.' });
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
          destination: `${origin} → ${destination}`,
          type: 'flight-desk',
          details: { tripType, departDate, returnDate, passengers, cabin, fareCategory },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: 'error', msg: data.error || 'Could not submit flight request.' });
      } else {
        saveTripRecord({
          referenceId: data.referenceId,
          destination: `${origin} → ${destination}`,
          type: `Flight Desk (${tripType})`,
          submittedAt: data.submittedAt || new Date().toISOString(),
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          travellers: passengers,
          notes: `${cabin} · ${fareCategory}`,
        });
        setStatus({
          type: 'success',
          refId: data.referenceId,
          msg: 'Our IATA ticketing desk is checking airline-direct & consolidator fares for your route.',
        });
      }
    } catch {
      setStatus({ type: 'error', msg: 'Network error. Please retry.' });
    }
  };

  return (
    <div className="bg-[#FFF8F0] min-h-screen pb-16">
      <section className="bg-[#1E1915] text-white border-b border-white/10">
        <div className="wrap py-10">
          <div className="text-xs text-white/70">
            <Link to="/" className="hover:text-[#FFB066]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">Flights</span>
          </div>
          <div className="mt-3 max-w-3xl">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FFB066]">
              IATA Accredited Ticketing
            </span>
            <h1 className="mt-1.5 font-display font-bold text-3xl sm:text-4xl text-white">
              IATA Flight Ticketing &amp; Special Fares Desk
            </h1>
            <p className="mt-2.5 text-sm text-white/80 leading-relaxed">
              Book domestic and international one-way, round-trip, and multi-city itineraries—with access to Student
              extra-baggage fares, Senior Citizen discounts, Armed Forces fares, and group blocks.
            </p>
          </div>
        </div>
      </section>

      <div className="wrap -mt-6 relative z-10 max-w-5xl">
        {status.type === 'success' ? (
          <div className="rounded-[24px] border border-[#EFE4D7] bg-white p-8 text-center shadow-sm">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
            <h2 className="mt-3 font-display font-bold text-2xl text-[#2B2B2B]">Flight Fare Request Received</h2>
            <p className="mt-2 text-sm text-[#6B6F78]">{status.msg}</p>
            <div className="mt-4 inline-block rounded-full bg-[#FFF8F0] border border-[#EFE0CF] px-5 py-2 text-sm">
              Reference: <strong className="tabular-nums text-[#E46F00]">{status.refId}</strong>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setStatus({ type: 'idle' })}
                className="btn-o"
              >
                Search Another Route
              </button>
              <a
                href={`https://wa.me/919205129996?text=${encodeURIComponent(
                  `Hi ASAP Holidays Flight Desk! Ref ${status.refId}: Checking ${origin} to ${destination} (${passengers}, ${cabin}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-extrabold text-white"
              >
                WhatsApp Flight Desk →
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rounded-[24px] border border-[#EFE4D7] bg-white p-6 sm:p-8 shadow-md">
            {/* Trip Type */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#F2E6D8]">
              <div className="inline-flex rounded-full bg-[#FFF8F0] p-1 border border-[#EFE0CF]">
                {(['Round-Trip', 'One-Way', 'Multi-City'] as TripType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setTripType(type)}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      tripType === type ? 'bg-[#FF8000] text-white shadow-xs' : 'text-[#6B6F78] hover:text-[#21242C]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(['Regular Fare', 'Student Fare', 'Senior Citizen', 'Armed Forces'] as FareCategory[]).map((fc) => (
                  <button
                    key={fc}
                    type="button"
                    onClick={() => setFareCategory(fc)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      fareCategory === fc
                        ? 'border-[#FF8000] bg-[#FFF1E3] text-[#E46F00]'
                        : 'border-[#E9E6E2] text-[#6B6F78] hover:bg-[#FFF8F0]'
                    }`}
                  >
                    {fc}
                  </button>
                ))}
              </div>
            </div>

            {status.type === 'error' && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                {status.msg}
              </div>
            )}

            {/* Route & Dates */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-5">
                <label className="block text-xs font-bold text-[#6B6F78] mb-1.5">From</label>
                <input
                  list="airports-list"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-[#FF8000]"
                />
              </div>
              <div className="md:col-span-2 flex justify-center">
                <button
                  type="button"
                  onClick={swapCities}
                  aria-label="Swap departure and arrival cities"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E9E6E2] text-[#E46F00] hover:bg-[#FFF8F0] cursor-pointer"
                >
                  <ArrowLeftRight className="h-4 w-4" />
                </button>
              </div>
              <div className="md:col-span-5">
                <label className="block text-xs font-bold text-[#6B6F78] mb-1.5">To</label>
                <input
                  list="airports-list"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-[#FF8000]"
                />
              </div>
              <datalist id="airports-list">
                {POPULAR_AIRPORTS.map((a) => (
                  <option key={a} value={a} />
                ))}
              </datalist>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#6B6F78] mb-1.5">Departure Date</label>
                <input
                  type="date"
                  value={departDate}
                  onChange={(e) => setDepartDate(e.target.value)}
                  className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF8000]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#6B6F78] mb-1.5">Return Date</label>
                <input
                  type="date"
                  disabled={tripType === 'One-Way'}
                  value={tripType === 'One-Way' ? '' : returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF8000] disabled:bg-[#F7F4F0] disabled:text-[#9CA3AF]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#6B6F78] mb-1.5">Passengers</label>
                <select
                  value={passengers}
                  onChange={(e) => setPassengers(e.target.value)}
                  className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm bg-white outline-none focus:border-[#FF8000]"
                >
                  <option>1 Adult</option>
                  <option>2 Adults</option>
                  <option>2 Adults, 1 Child</option>
                  <option>4+ Group</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#6B6F78] mb-1.5">Cabin Class</label>
                <select
                  value={cabin}
                  onChange={(e) => setCabin(e.target.value)}
                  className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm bg-white outline-none focus:border-[#FF8000]"
                >
                  <option>Economy</option>
                  <option>Premium Economy</option>
                  <option>Business Class</option>
                </select>
              </div>
            </div>

            {/* Contact row */}
            <div className="mt-6 pt-5 border-t border-[#F2E6D8] grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#6B6F78] mb-1.5">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Passenger / contact name"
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
                  placeholder="+91 98100 00000"
                  className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF8000]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#6B6F78] mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#E9E6E2] px-3.5 py-2.5 text-sm outline-none focus:border-[#FF8000]"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#6B6F78]">
                <Plane className="h-4 w-4 text-[#FF8000] shrink-0" />
                <span>Includes baggage allowance verification, seat blocking &amp; transparent IATA billing.</span>
              </div>
              <button
                type="submit"
                disabled={status.type === 'loading'}
                className="btn-o disabled:opacity-60"
              >
                {status.type === 'loading' ? 'Checking Fares...' : 'Get Best Flight Quote'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
