import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Phone, ArrowRight, Eye, EyeOff, Sparkles, ShieldAlert } from 'lucide-react';

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="heart-svg">
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.9-8.6a5.5 5.5 0 0 0-.1-7.8Z" />
  </svg>
);

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Redirect to patient dashboard upon registration
    navigate('/patient/dashboard');
  };

  return (
    <main className="auth-page">
      {/* Visual Showcase Side Panel */}
      <section className="auth-showcase">
        <Link className="brand" to="/login">
          <span className="brand-mark">
            <HeartIcon />
          </span>
          <span>Care<span>Sync</span></span>
        </Link>
        
        <div className="showcase-copy">
          <p className="eyebrow">JOIN CARESYNC HEALTHCARE</p>
          <h1>Start your journey with <em>connected care.</em></h1>
          <p>Create a secure patient account to book appointments, inspect digital prescriptions, and download medical reports.</p>
        </div>

        <div className="care-card">
          <div className="care-avatars">
            <span>AP</span>
            <span>AS</span>
            <span>PN</span>
            <b>+14</b>
          </div>
          <div>
            <strong>Seamless Health Portal</strong>
            <small>Integrated clinic portal for patients</small>
          </div>
          <i className="pulse-dot" />
        </div>

        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="plus plus-one">+</div>
        <div className="plus plus-two">+</div>
      </section>

      {/* Auth Form Panel */}
      <section className="auth-panel">
        <div className="auth-form-wrap fade-up">
          <p className="mobile-brand">
            <span className="brand-mark"><HeartIcon /></span>
            Care<span>Sync</span>
          </p>

          <div className="form-heading">
            <p className="eyebrow">PATIENT REGISTRATION</p>
            <h2>Create Patient Account</h2>
            <p>Enter your personal details to register for CareSync Health Services:</p>
          </div>

          {/* Doctor & Admin Notice Bar */}
          <div className="demo-credentials-bar" style={{ background: '#fff8eb', borderColor: '#fce8c5' }}>
            <ShieldAlert className="icon-xs text-amber" />
            <span className="demo-label" style={{ color: '#92400e', textTransform: 'none' }}>
              Doctor & Admin accounts are created by Clinic Administration. <Link to="/login" style={{ color: '#0e5a58', fontWeight: 700 }}>Sign in here</Link>.
            </span>
          </div>

          <form onSubmit={handleSubmit}>
            <label>
              Full Patient Name
              <div className="input-with-icon">
                <User className="input-icon" />
                <input
                  type="text"
                  placeholder="e.g. Ananya Patel"
                  required
                />
              </div>
            </label>

            <div className="two-fields">
              <label>
                Email Address
                <div className="input-with-icon">
                  <Mail className="input-icon" />
                  <input type="email" placeholder="ananya.patel@example.com" required />
                </div>
              </label>

              <label>
                Phone Number
                <div className="input-with-icon">
                  <Phone className="input-icon" />
                  <input type="text" placeholder="+91 98765 43210" required />
                </div>
              </label>
            </div>

            <div className="two-fields">
              <label>
                Age
                <input type="number" placeholder="28" min="1" max="120" required />
              </label>

              <label>
                Blood Group
                <select className="input-select" required defaultValue="O+">
                  <option value="O+">O+</option>
                  <option value="A+">A+</option>
                  <option value="B+">B+</option>
                  <option value="AB+">AB+</option>
                  <option value="O-">O-</option>
                  <option value="A-">A-</option>
                  <option value="B-">B-</option>
                  <option value="AB-">AB-</option>
                </select>
              </label>
            </div>

            <label>
              Password
              <div className="password-input">
                <Lock className="input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="icon-xs" /> : <Eye className="icon-xs" />}
                </button>
              </div>
            </label>

            <button className="primary-button" type="submit">
              <span>Register Patient Account</span>
              <ArrowRight className="icon-sm" />
            </button>
          </form>

          <p className="switch-auth">
            Already have an account? <Link to="/login">Sign in here</Link>
          </p>

          <p className="secure-note">
            <Sparkles className="icon-xs text-mint" /> Your healthcare data is encrypted and protected
          </p>
        </div>
      </section>
    </main>
  );
}

export default Register;
