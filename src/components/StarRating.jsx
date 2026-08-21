import PropTypes from 'prop-types';
import './StarRating.css';

export default function StarRating({ value = 0, size = 'sm', showValue = false, count }) {
  const full = Math.floor(value);
  const hasHalf = value - full >= 0.25 && value - full < 0.75;
  const empty = 5 - full - (hasHalf ? 1 : 0);

  return (
    <div className={`star-rating star-${size}`} aria-label={`Rated ${value} out of 5`}>
      <span className="stars" aria-hidden="true">
        {Array.from({ length: full }).map((_, i) => (
          <Star key={`f${i}`} type="full" />
        ))}
        {hasHalf && <Star type="half" />}
        {Array.from({ length: empty }).map((_, i) => (
          <Star key={`e${i}`} type="empty" />
        ))}
      </span>
      {showValue && <span className="rating-value">{value.toFixed(1)}</span>}
      {count != null && <span className="rating-count">({count})</span>}
    </div>
  );
}

function Star({ type }) {
  return (
    <span className={`star star-${type}`}>
      <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
        <path
          d="M12 2l2.9 6.2 6.8.8-5 4.7 1.4 6.7L12 17.8 5.9 20.4l1.4-6.7-5-4.7 6.8-.8L12 2z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}

StarRating.propTypes = {
  value: PropTypes.number,
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  showValue: PropTypes.bool,
  count: PropTypes.number,
};

Star.propTypes = {
  type: PropTypes.oneOf(['full', 'half', 'empty']).isRequired,
};
