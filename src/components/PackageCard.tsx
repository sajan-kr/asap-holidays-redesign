import { Link } from 'react-router-dom';
import { HolidayPackage, formatINR } from '../data/travelData';
import { DestinationVisual } from './DestinationVisual';

interface PackageCardProps {
  pkg: HolidayPackage;
  onOpenInquiry?: (destination?: string, title?: string) => void;
}

export function PackageCard({ pkg, onOpenInquiry }: PackageCardProps) {
  const detailUrl = `/packages/${pkg.slug}`;
  const highlightLine = pkg.highlights.slice(0, 2).join(' · ');

  return (
    <article className="card2 group">
      <Link className="ph2" to={detailUrl} aria-label={pkg.title}>
        <DestinationVisual
          src={pkg.image}
          alt={pkg.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className={`tg ${pkg.who}`}>{pkg.who}</span>
        <span className="nt">
          {pkg.nights > 0 ? `${pkg.nights}N / ${pkg.days}D` : 'Flexible'}
        </span>
        <span className="pt">
          <small>Starting from</small>
          <b>
            {formatINR(pkg.startingPrice)} <span>/ person</span>
          </b>
        </span>
      </Link>

      <div className="b2">
        <span className="loc">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
          </svg>
          {pkg.destinationName}
        </span>

        <h3>
          <Link to={detailUrl} className="hover:text-[#E46F00] transition-colors">
            {pkg.title}
          </Link>
        </h3>

        {highlightLine && (
          <p className="hl" title={highlightLine}>
            {highlightLine}
          </p>
        )}

        <div className="row">
          {onOpenInquiry ? (
            <button
              type="button"
              onClick={() => onOpenInquiry(pkg.destinationName, `Enquire: ${pkg.title}`)}
              className="btn-enq"
            >
              Enquire Now
            </button>
          ) : (
            <Link className="btn-enq" to={`${detailUrl}#quick-enquire`}>
              Enquire Now
            </Link>
          )}
          <Link className="btn-o" to={detailUrl}>
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
