import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Stethoscope, ShieldCheck, Mail, Lock, ArrowRight, Eye, EyeOff, Sparkles } from 'lucide-react';

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="heart-svg">
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.9-8.6a5.5 5.5 0 0 0-.1-7.8Z" />
  </svg>
);

const demoCredentials = {
  patient: { email: 'ananya.patel@clinic.com', pass: 'patient123' },
  doctor: { email: 'dr.aarav@clinic.com', pass: 'doctor123' },
  admin: { email: 'admin@clinic.com', pass: 'admin123' },
};

function Login() {
  const [role, setRole] = useState('patient');
  const [email, setEmail] = useState(demoCredentials.patient.email);
  const [password, setPassword] = useState(demoCredentials.patient.pass);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    setEmail(demoCredentials[newRole].email);
    setPassword(demoCredentials[newRole].pass);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (role === 'patient') {
      navigate('/patient/dashboard');
    } else if (role === 'doctor') {
      navigate('/doctor/dashboard');
    } else if (role === 'admin') {
      navigate('/admin/dashboard');
    }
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
          <p className="eyebrow">CONNECTED CARE, MADE SIMPLE</p>
          <h1>Every patient deserves <em>your best day.</em></h1>
          <p>Bring appointments, medical records, and care teams together in one calm, secure workspace.</p>
        </div>

        <div className="care-card">
          <div className="care-avatars">
            <span>AP</span>
            <span>AS</span>
            <span>PN</span>
            <b>+14</b>
          </div>
          <div>
            <strong>Care, in perfect rhythm</strong>
            <small>Trusted by modern clinics every day</small>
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
            <p className="eyebrow">WELCOME BACK TO CARESYNC</p>
            <h2>
              {role === 'patient' && 'Patient Sign In'}
              {role === 'doctor' && 'Doctor Desk Sign In'}
              {role === 'admin' && 'Admin Master Sign In'}
            </h2>
            <p>Select your workspace role to log in:</p>
          </div>

          {/* Role Switcher Tabs with Lucide Icons */}
          <div className="auth-role-tabs" role="tablist" aria-label="Select Login Role">
            <button
              type="button"
              className={`role-tab-btn ${role === 'patient' ? 'active patient-active' : ''}`}
              onClick={() => handleRoleChange('patient')}
            >
              <User className="icon-sm" /> <span>Patient</span>
            </button>
            <button
              type="button"
              className={`role-tab-btn ${role === 'doctor' ? 'active doctor-active' : ''}`}
              onClick={() => handleRoleChange('doctor')}
            >
              <Stethoscope className="icon-sm" /> <span>Doctor</span>
            </button>
            <button
              type="button"
              className={`role-tab-btn ${role === 'admin' ? 'active admin-active' : ''}`}
              onClick={() => handleRoleChange('admin')}
            >
              <ShieldCheck className="icon-sm" /> <span>Admin</span>
            </button>
          </div>

          {/* Quick Demo Fill Bar */}
          <div className="demo-credentials-bar">
            <span className="demo-label">Quick Demo:</span>
            <button
              type="button"
              className="demo-chip-btn"
              onClick={() => handleRoleChange('patient')}
            >
              Patient Demo
            </button>
            <button
              type="button"
              className="demo-chip-btn"
              onClick={() => handleRoleChange('doctor')}
            >
              Doctor Demo
            </button>
            <button
              type="button"
              className="demo-chip-btn"
              onClick={() => handleRoleChange('admin')}
            >
              Admin Demo
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <label>
              Email Address
              <div className="input-with-icon">
                <Mail className="input-icon" />
                <input
                  type="email"
                  placeholder={
                    role === 'patient'
                      ? 'ananya.patel@clinic.com'
                      : role === 'doctor'
                        ? 'dr.aarav@clinic.com'
                        : 'admin@clinic.com'
                  }
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </label>

            <label>
              Password
              <div className="password-input">
                <Lock className="input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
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

            <div className="form-options">
              <label className="checkbox">
                <input type="checkbox" defaultChecked />
                <span>Remember me</span>
              </label>
              <a href="#forgot">Forgot password?</a>
            </div>

            <button className="primary-button" type="submit">
              <span>Sign In as {role.charAt(0).toUpperCase() + role.slice(1)}</span>
              <ArrowRight className="icon-sm" />
            </button>
          </form>

          <p className="switch-auth">
            New to CareSync? <Link to="/register">Create an account</Link>
          </p>

          <p className="secure-note">
            <Sparkles className="icon-xs text-mint" /> Your healthcare data is 256-bit encrypted and protected
          </p>
        </div>
      </section>
    </main>
  );
}

export default Login;
