import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import './CartPage.css';

export default function Cart() {
  const { items, subtotal, itemCount, clearCart } = useCart();
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 8.99;
  const tax = +(subtotal * 0.08).toFixed(2);
  const total = +(subtotal + shipping + tax).toFixed(2);

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <section className="section">
          <div className="container">
            <div className="cart-empty">
              <span className="cart-empty-icon" aria-hidden="true">🛒</span>
              <h1>Your cart is empty</h1>
              <p>Looks like you haven&apos;t added anything yet. Let&apos;s fix that.</p>
              <Link to="/shop" className="btn btn-primary btn-lg">Start Shopping</Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <section className="page-header">
        <div className="container">
          <span className="chip">Checkout</span>
          <h1 className="page-header-title">Your Cart</h1>
          <p className="page-header-subtitle">
            {itemCount} item{itemCount !== 1 ? 's' : ''} ready to go.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cart-layout">
            <div className="cart-items-col">
              <div className="cart-items-header">
                <h2>Items</h2>
                <button type="button" className="cart-clear-btn" onClick={clearCart}>
                  Clear all
                </button>
              </div>
              <div className="cart-items-list">
                {items.map((item) => (
                  <CartItem key={item.id} item={item} />
                ))}
              </div>
              <Link to="/shop" className="btn btn-secondary cart-continue">Continue Shopping</Link>
            </div>

            <aside className="cart-summary glass">
              <h2 className="cart-summary-title">Order Summary</h2>
              <dl className="cart-summary-rows">
                <div className="cart-summary-row">
                  <dt>Subtotal</dt>
                  <dd>${subtotal.toFixed(2)}</dd>
                </div>
                <div className="cart-summary-row">
                  <dt>Shipping</dt>
                  <dd>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</dd>
                </div>
                <div className="cart-summary-row">
                  <dt>Tax (8%)</dt>
                  <dd>${tax.toFixed(2)}</dd>
                </div>
                <div className="cart-summary-row cart-summary-total">
                  <dt>Total</dt>
                  <dd>${total.toFixed(2)}</dd>
                </div>
              </dl>
              {subtotal < 50 && subtotal > 0 && (
                <p className="cart-summary-note">
                  Add ${(50 - subtotal).toFixed(2)} more for free shipping.
                </p>
              )}
              <Link to="/checkout" className="btn btn-primary btn-block btn-lg">
                Checkout
              </Link>
              <Link to="/shop" className="cart-summary-back">Back to shop</Link>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
