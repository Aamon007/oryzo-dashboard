import { Link, useLocation } from 'react-router-dom';
import './OrderSuccess.css';

export default function OrderSuccess() {
  const location = useLocation();
  const { total, orderNumber } = location.state || { total: '0.00', orderNumber: 'NX-00000000' };

  return (
    <div className="order-success-page">
      <section className="section">
        <div className="container">
          <div className="success-card glass">
            <div className="success-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h1 className="success-title">Order Confirmed!</h1>
            <p className="success-text">
              Thanks for shopping with NexusPlay. Your order has been placed successfully.
            </p>

            <div className="success-meta">
              <div className="success-meta-item">
                <span className="success-meta-label">Order Number</span>
                <span className="success-meta-value">{orderNumber}</span>
              </div>
              <div className="success-meta-item">
                <span className="success-meta-label">Total Paid</span>
                <span className="success-meta-value">${total}</span>
              </div>
            </div>

            <div className="success-actions">
              <Link to="/shop" className="btn btn-primary btn-lg">Continue Shopping</Link>
              <Link to="/" className="btn btn-secondary btn-lg">Back to Home</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
