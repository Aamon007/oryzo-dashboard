import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './CategoryCard.css';

export default function CategoryCard({ category, index = 0 }) {
  const { ref, visible } = useScrollReveal();
  return (
    <Link
      ref={ref}
      to={`/shop?category=${encodeURIComponent(category.name)}`}
      className={`category-card reveal ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${(index % 4) * 80}ms` }}
    >
      <div className="category-card-media">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="category-card-img"
        />
        <div className="category-card-overlay" />
        <span className="category-card-icon" aria-hidden="true">{category.icon}</span>
      </div>
      <div className="category-card-body">
        <h3 className="category-card-name">{category.name}</h3>
        <span className="category-card-count">{category.count} item{category.count !== 1 ? 's' : ''}</span>
      </div>
    </Link>
  );
}

CategoryCard.propTypes = {
  category: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
    count: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
  }).isRequired,
  index: PropTypes.number,
};
