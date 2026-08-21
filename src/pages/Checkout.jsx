import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Checkout.css';

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 8.99;
  const tax = +(subtotal * 0.08).toFixed(2);
  const total = +(subtotal + shipping + tax).toFixed(2);

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (items.length === 0 && !submitted) {
    return (
      <div className="checkout-page">
        <section className="section">
          <div className="container">
            <div className="checkout-empty">
              <span className="checkout-empty-icon" aria-hidden="true">🛒</span>
              <h1>Your cart is empty</h1>
              <p>Add some gaming gear before checking out.</p>
              <Link to="/shop" className="btn btn-primary btn-lg">Start Shopping</Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required.';
    if (!form.email.trim()) next.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email.';
    if (!form.phone.trim()) next.phone = 'Phone number is required.';
    if (!form.address.trim()) next.address = 'Address is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    clearCart();
    navigate('/order-success', { state: { total, orderNumber: generateOrderNumber() } });
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  return (
    <div className="checkout-page">
      <section className="section section-tight">
        <div className="container">
          <span className="chip">Checkout</span>
          <h1 className="page-header-title">Complete Your Order</h1>
          <p className="page-header-subtitle">
            {items.length} item{items.length !== 1 ? 's' : ''} in your cart.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <form className="checkout-layout" onSubmit={handleSubmit} noValidate>
            <div className="checkout-form-col">
              <div className="glass checkout-form-card">
                <h2 className="checkout-form-title">Customer Information</h2>
                <div className="checkout-fields">
                  <div className="field">
                    <label htmlFor="fullName">Full Name</label>
                    <input
                      id="fullName"
                      className={`input ${errors.fullName ? 'input-error' : ''}`}
                      type="text"
                      placeholder="John Doe"
                      value={form.fullName}
                      onChange={handleChange('fullName')}
                    />
                    {errors.fullName && <p className="field-error">{errors.fullName}</p>}
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      className={`input ${errors.email ? 'input-error' : ''}`}
                      type="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={handleChange('email')}
                    />
                    {errors.email && <p className="field-error">{errors.email}</p>}
                  </div>
                  <div className="field">
                    <label htmlFor="phone">Phone</label>
                    <input
                      id="phone"
                      className={`input ${errors.phone ? 'input-error' : ''}`}
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={form.phone}
                      onChange={handleChange('phone')}
                    />
                    {errors.phone && <p className="field-error">{errors.phone}</p>}
                  </div>
                  <div className="field">
                    <label htmlFor="address">Address</label>
                    <textarea
                      id="address"
                      className={`textarea ${errors.address ? 'input-error' : ''}`}
                      placeholder="123 Game St, Console City, GC 12345"
                      value={form.address}
                      onChange={handleChange('address')}
                    />
                    {errors.address && <p className="field-error">{errors.address}</p>}
                  </div>
                </div>
              </div>
            </div>

            <aside className="checkout-summary-col">
              <div className="glass checkout-summary">
                <h2 className="checkout-summary-title">Order Summary</h2>
                <div className="checkout-items">
                  {items.map((item) => (
                    <div key={item.id} className="checkout-item">
                      <div className="checkout-item-media">
                        <img src={item.image} alt={item.name} loading="lazy" />
                      </div>
                      <div className="checkout-item-info">
                        <span className="checkout-item-name">{item.name}</span>
                        <span className="checkout-item-meta">Qty: {item.quantity}</span>
                      </div>
                      <span className="checkout-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <dl className="checkout-summary-rows">
                  <div className="checkout-summary-row">
                    <dt>Subtotal</dt>
                    <dd>${subtotal.toFixed(2)}</dd>
                  </div>
                  <div className="checkout-summary-row">
                    <dt>Shipping</dt>
                    <dd>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</dd>
                  </div>
                  <div className="checkout-summary-row">
                    <dt>Tax (8%)</dt>
                    <dd>${tax.toFixed(2)}</dd>
                  </div>
                  <div className="checkout-summary-row checkout-summary-total">
                    <dt>Total</dt>
                    <dd>${total}</dd>
                  </div>
                </dl>
                {subtotal < 50 && subtotal > 0 && (
                  <p className="checkout-summary-note">
                    Add ${(50 - subtotal).toFixed(2)} more for free shipping.
                  </p>
                )}
                <button type="submit" className="btn btn-primary btn-block btn-lg">
                  Place Order
                </button>
                <Link to="/cart" className="checkout-back">Back to cart</Link>
              </div>
            </aside>
          </form>
        </div>
      </section>
    </div>
  );
}

function generateOrderNumber() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'NX-';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}
