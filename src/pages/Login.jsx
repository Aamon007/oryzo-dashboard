import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Login.css';

export default function Login() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const isLogin = mode === 'login';

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (!isLogin && !form.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    setDone(true);
    setTimeout(() => setDone(false), 3500);
  };

  return (
    <div className="login-page">
      <section className="section">
        <div className="container">
          <div className="login-card glass">
            <div className="login-tabs">
              <button
                type="button"
                className={`login-tab ${isLogin ? 'active' : ''}`}
                onClick={() => { setMode('login'); setError(''); }}
              >
                Login
              </button>
              <button
                type="button"
                className={`login-tab ${!isLogin ? 'active' : ''}`}
                onClick={() => { setMode('register'); setError(''); }}
              >
                Register
              </button>
            </div>

            <h1 className="login-title">{isLogin ? 'Welcome back' : 'Join NexusPlay'}</h1>
            <p className="login-subtitle">
              {isLogin ? 'Sign in to access your cart and orders.' : 'Create an account to start your journey.'}
            </p>

            {done ? (
              <div className="login-success" role="status">
                {isLogin ? 'Signed in successfully!' : 'Account created! Welcome to NexusPlay.'}
              </div>
            ) : (
              <form className="login-form" onSubmit={handleSubmit} noValidate>
                {!isLogin && (
                  <div className="field">
                    <label htmlFor="name">Name</label>
                    <input
                      id="name"
                      type="text"
                      className="input"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                )}
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    className="input"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label htmlFor="password">Password</label>
                  <input
                    id="password"
                    type="password"
                    className="input"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                </div>
                {error && <p className="field-error">{error}</p>}
                <button type="submit" className="btn btn-primary btn-block btn-lg">
                  {isLogin ? 'Login' : 'Create Account'}
                </button>
              </form>
            )}

            <p className="login-foot">
              <Link to="/" className="login-back">Back to home</Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
