import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { useCart } from '../context/CartContext';
import StarRating from './StarRating';
import './ProductModal.css';

export default function ProductModal({ product, open, onClose }) {
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();
  const overlayRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setQty(1);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open || !product) return null;

  const handleAddToCart = () => {
    addToCart(product, qty);
    onClose();
  };

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <div
      className={`modal-overlay ${open ? 'open' : ''}`}
      ref={overlayRef}
      onClick={handleOverlayClick}
      aria-hidden={!open}
    >
      <div className="modal-panel" role="dialog" aria-modal="true" aria-label={`Quick view: ${product.name}`}>
        <button
          ref={closeBtnRef}
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close quick view"
        >
          &times;
        </button>

        <div className="modal-image-wrap">
          <img src={product.image} alt={product.name} className="modal-image" />
          {product.discount > 0 && (
            <span className="badge-discount">-{product.discount}%</span>
          )}
        </div>

        <div className="modal-body">
          <span className="modal-category">{product.category}</span>
          <h2 className="modal-title">{product.name}</h2>
          <StarRating value={product.rating} size="md" showValue />

          <div className="modal-price-row">
            <span className="modal-price">${product.price.toFixed(2)}</span>
            {product.oldPrice && (
              <span className="modal-old-price">${product.oldPrice.toFixed(2)}</span>
            )}
          </div>

          {product.description && (
            <p className="modal-description">{product.description}</p>
          )}

          <div className="modal-actions">
            <div className="qty-control">
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                disabled={qty <= 1}
                aria-label="Decrease quantity"
              >
                &minus;
              </button>
              <span className="qty-value">{qty}</span>
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-block"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

ProductModal.propTypes = {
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
  }),
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};
