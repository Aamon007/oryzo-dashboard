import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import StarRating from './StarRating';
import { useCart } from '../context/CartContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './ProductCard.css';

export default function ProductCard({ product, index = 0, onOpenModal }) {
  const { addToCart } = useCart();
  const { ref, visible } = useScrollReveal();

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = '/images/products/gaming-accessory-01.jpg';
  };

  return (
    <article
      ref={ref}
      className={`product-card reveal ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${(index % 4) * 80}ms` }}
    >
      <div className="product-card-media">
        {product.discount > 0 && (
          <span className="badge-discount">
            -{product.discount}%
          </span>
        )}

        <Link
          to={`/product/${product.id}`}
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="product-card-img"
            onError={handleImageError}
          />
        </Link>

        <div className="product-card-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => addToCart(product, 1)}
          >
            Add to Cart
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onOpenModal?.(product)}
          >
            View Details
          </button>
        </div>
      </div>

      <div className="product-card-body">
        <span className="product-card-category">
          {product.category}
        </span>

        <h3 className="product-card-name">
          <Link to={`/product/${product.id}`}>
            {product.name}
          </Link>
        </h3>

        <StarRating
          value={product.rating}
          size="sm"
          showValue
        />

        <div className="product-card-price-row">
          <div className="product-card-prices">
            <span className="product-card-price">
              ${product.price.toFixed(2)}
            </span>

            {product.oldPrice && (
              <span className="product-card-old">
                ${product.oldPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

ProductCard.propTypes = {
  product: PropTypes.shape({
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
  }).isRequired,
  index: PropTypes.number,
  onOpenModal: PropTypes.func,
};