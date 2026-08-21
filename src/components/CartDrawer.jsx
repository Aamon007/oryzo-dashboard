import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from './CartItem';
import './CartDrawer.css';

export default function CartDrawer() {
  const { items, drawerOpen, setDrawerOpen, subtotal, itemCount, clearCart } = useCart();

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setDrawerOpen]);

  return (
    <>
      <div
        className={`cart-drawer-overlay ${drawerOpen ? 'open' : ''}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden={!drawerOpen}
      />
      <aside
        className={`cart-drawer ${drawerOpen ? 'open' : ''}`}
        role="dialog"
        aria-label="Shopping cart"
        aria-hidden={!drawerOpen}
      >
        <div className="cart-drawer-header">
          <h2 className="cart-drawer-title">
            Your Cart <span className="cart-drawer-count">({itemCount})</span>
          </h2>
          <button
            type="button"
            className="cart-drawer-close"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close cart"
          >
            &times;
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-drawer-empty">
            <p className="cart-drawer-empty-text">Your cart is empty.</p>
            <Link
              to="/shop"
              className="btn btn-primary"
              onClick={() => setDrawerOpen(false)}
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-drawer-items">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>
            <div className="cart-drawer-footer">
              <div className="cart-drawer-subtotal">
                <span>Subtotal</span>
                <span className="cart-drawer-subtotal-value">${subtotal.toFixed(2)}</span>
              </div>
              <p className="cart-drawer-hint">Shipping and taxes calculated at checkout.</p>
              <div className="cart-drawer-actions">
                <Link
                  to="/cart"
                  className="btn btn-secondary btn-block"
                  onClick={() => setDrawerOpen(false)}
                >
                  View Cart
                </Link>
                <Link
                  to="/checkout"
                  className="btn btn-primary btn-block"
                  onClick={() => setDrawerOpen(false)}
                >
                  Checkout
                </Link>
              </div>
              <button
                type="button"
                className="cart-drawer-clear"
                onClick={clearCart}
              >
                Clear cart
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
