import PropTypes from 'prop-types';
import ProductCard from './ProductCard';
import './ProductGrid.css';

export default function ProductGrid({ products: list, loading, onOpenModal }) {
  if (loading) {
    return (
      <div className="product-grid">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="product-skeleton" />
        ))}
      </div>
    );
  }

  if (!list || list.length === 0) {
    return (
      <div className="product-grid-empty">
        <p>No products match your filters.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {list.map((p, i) => (
        <ProductCard key={p.id} product={p} index={i} onOpenModal={onOpenModal} />
      ))}
    </div>
  );
}

ProductGrid.propTypes = {
  products: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    oldPrice: PropTypes.number,
    rating: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    description: PropTypes.string,
    discount: PropTypes.number,
    featured: PropTypes.bool,
    bestSeller: PropTypes.bool,
  })),
  loading: PropTypes.bool,
  onOpenModal: PropTypes.func,
};
