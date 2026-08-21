import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StarRating from '../components/StarRating';
import ProductGrid from '../components/ProductGrid';
import { getProductById, getRelatedProducts } from '../data/products';
import { useCart } from '../context/CartContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './ProductDetails.css';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = getProductById(id);

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setAdded(false);
  }, [id]);

  const relatedRef = useScrollReveal();
  const related = product ? getRelatedProducts(product) : [];

  if (!product) {
    return (
      <div className="container section">
        <div className="product-not-found">
          <h1>Product not found</h1>
          <p>The item you&apos;re looking for may have been removed.</p>
          <Link to="/shop" className="btn btn-primary">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = '/images/products/gaming-accessory-01.jpg';
  };

  return (
    <div className="product-details">
      <section className="section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/shop">Shop</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/shop?category=${encodeURIComponent(product.category)}`}>{product.category}</Link>
            <span aria-hidden="true">/</span>
            <span className="breadcrumb-current">{product.name}</span>
          </nav>

          <div className="product-detail-grid">
            <div className="product-detail-media scale-in">
              <div className="product-detail-image-wrap">
                {product.discount > 0 && (
                  <span className="badge-discount">-{product.discount}%</span>
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-detail-image"
                  onError={handleImageError}
                />
              </div>
            </div>

            <div className="product-detail-info fade-up">
              <span className="product-detail-category">{product.category}</span>
              <h1 className="product-detail-name">{product.name}</h1>
              <div className="product-detail-rating">
                <StarRating value={product.rating} size="md" showValue />
                <span className="product-detail-rating-text">
                  {product.rating} out of 5
                </span>
              </div>

              <p className="product-detail-desc">{product.description}</p>

              <div className="product-detail-price-row">
                <span className="product-detail-price">${product.price.toFixed(2)}</span>
                {product.oldPrice && (
                  <span className="product-detail-old">${product.oldPrice.toFixed(2)}</span>
                )}
                {product.discount > 0 && (
                  <span className="product-detail-save">Save {product.discount}%</span>
                )}
              </div>

              <div className="product-detail-features">
                <span className="product-detail-feature">Free Shipping</span>
                <span className="product-detail-feature">2-Year Warranty</span>
                <span className="product-detail-feature">30-Day Returns</span>
              </div>

              <div className="product-detail-buy">
                <div className="qty-control qty-control-lg">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    &minus;
                  </button>
                  <span className="qty-value">{quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className={`btn btn-secondary btn-lg ${added ? 'added' : ''}`}
                  onClick={handleAddToCart}
                >
                  {added ? 'Added!' : 'Add to Cart'}
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  onClick={handleBuyNow}
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div ref={relatedRef.ref} className={`related-section reveal ${relatedRef.visible ? 'is-visible' : ''}`}>
              <h2 className="related-title">Related Products</h2>
              <ProductGrid products={related} />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
