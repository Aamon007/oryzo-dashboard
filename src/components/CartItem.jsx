import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CartItem.css';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = '/images/products/gaming-accessory-01.jpg';
  };

  return (
    <div className="cart-item">
      <Link to={`/product/${item.id}`} className="cart-item-media">
        <img src={item.image} alt={item.name} loading="lazy" onError={handleImageError} />
      </Link>
      <div className="cart-item-body">
        <div className="cart-item-info">
          <span className="cart-item-category">{item.category}</span>
          <Link to={`/product/${item.id}`} className="cart-item-name">{item.name}</Link>
          <span className="cart-item-price">${item.price.toFixed(2)}</span>
        </div>
        <div className="cart-item-controls">
          <div className="qty-control">
            <button
              type="button"
              className="qty-btn"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
              aria-label="Decrease quantity"
            >
              &minus;
            </button>
            <span className="qty-value">{item.quantity}</span>
            <button
              type="button"
              className="qty-btn"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <button
            type="button"
            className="cart-item-remove"
            onClick={() => removeFromCart(item.id)}
            aria-label={`Remove ${item.name}`}
          >
            Remove
          </button>
        </div>
      </div>
      <div className="cart-item-total">
        ${(item.price * item.quantity).toFixed(2)}
      </div>
    </div>
  );
}

CartItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    quantity: PropTypes.number.isRequired,
  }).isRequired,
};
