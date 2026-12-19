import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Stethoscope, HeartPulse, Brain, Baby, Bone, Activity, Sparkles, 
  CheckCircle2, Star, ShieldCheck, Calendar, Clock, Pill, 
  FileText, ArrowRight, ChevronDown, ChevronUp, 
  Building2, Award, Users, Phone, Mail, MapPin, Check, IndianRupee 
} from 'lucide-react';

const HeartIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="heart-svg">
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.9-8.6a5.5 5.5 0 0 0-.1-7.8Z" />
  </svg>
);

const aboutHighlights = [
  {
    title: '15+ Years Legacy of Excellence',
    Icon: Award,
    desc: 'Delivering compassionate, patient-first healthcare across major specialties since 2011.',
  },
  {
    title: 'NABH Accredited Facility',
    Icon: ShieldCheck,
    desc: 'Meeting strict international healthcare quality, hygiene, and patient safety standards.',
  },
  {
    title: 'Multidisciplinary Medical Board',
    Icon: Users,
    desc: 'Collaborative case evaluations bringing together senior physicians and surgeons.',
  },
  {
    title: 'Minimal Wait Time & Digital Records',
    Icon: Clock,
    desc: 'Smart queue caller system with 256-bit encrypted digital health portal access.',
  },
];

const doctorsList = [
  {
    name: 'Dr. Aarav Sharma',
    title: 'Senior General Physician',
    degree: 'M.D. (Internal Medicine), MBBS',
    exp: '14+ Years Exp.',
    fee: '500',
    status: 'Available Today',
    specialty: 'General Medicine & Preventive Health',
    rating: '4.9',
    reviews: '230+ Reviews',
    avatar: 'AS',
    color: 'teal',
  },
  {
    name: 'Dr. Priya Nair',
    title: 'Chief Consultant Cardiologist',
    degree: 'M.D., D.M. (Cardiology), FACC',
    exp: '12+ Years Exp.',
    fee: '800',
    status: 'Available Today',
    specialty: 'Cardiovascular Care & Heart Health',
    rating: '4.9',
    reviews: '190+ Reviews',
    avatar: 'PN',
    color: 'sky',
  },
  {
    name: 'Dr. Sanjay Gupta',
    title: 'Orthopedic & Joint Surgeon',
    degree: 'M.S. (Orthopedics), D.N.B.',
    exp: '16+ Years Exp.',
    fee: '700',
    status: 'Available Tomorrow',
    specialty: 'Joint Replacement & Sports Medicine',
    rating: '4.8',
    reviews: '310+ Reviews',
    avatar: 'SG',
    color: 'amber',
  },
  {
    name: 'Dr. Ananya Sen',
    title: 'Pediatric Specialist',
    degree: 'M.D. (Pediatrics), D.C.H.',
    exp: '10+ Years Exp.',
    fee: '600',
    status: 'Available Today',
    specialty: 'Child Health, Growth & Immunization',
    rating: '4.9',
    reviews: '280+ Reviews',
    avatar: 'AS',
    color: 'coral',
  },
];

const healthcareServices = [
  {
    title: 'General Medicine & Consultation',
    Icon: Activity,
    desc: 'Comprehensive health checkups, chronic disease management, seasonal illness treatment, and lifestyle risk assessments.',
    features: ['Routine Checkups', 'Blood Pressure & Diabetes Care', 'Preventive Screenings'],
  },
  {
    title: 'Cardiology & Heart Care',
    Icon: HeartPulse,
    desc: 'Advanced ECG diagnostics, lipid profile analysis, hypertension control, and preventive cardiac wellness consultations.',
    features: ['Echocardiogram Testing', 'Hypertension Management', 'Cholesterol Monitoring'],
  },
  {
    title: 'Neurology & Brain Health',
    Icon: Brain,
    desc: 'Expert care for migraines, chronic headaches, nerve disorders, stress evaluation, and neurological health screenings.',
    features: ['Migraine Diagnostics', 'Nerve Health Care', 'Cognitive Assessment'],
  },
  {
    title: 'Pediatrics & Child Wellness',
    Icon: Baby,
    desc: 'Compassionate pediatric care, growth milestone tracking, newborn care guidelines, and complete vaccination schedules.',
    features: ['Newborn Screening', 'Pediatric Vaccination', 'Growth & Nutrition'],
  },
  {
    title: 'Orthopedics & Joint Care',
    Icon: Bone,
    desc: 'Specialized treatment for arthritis, joint pains, back pain management, sports injuries, and posture correction.',
    features: ['Arthritis & Joint Relief', 'Spine & Back Diagnostics', 'Physical Rehabilitation'],
  },
  {
    title: 'Digital Diagnostics & Reports',
    Icon: FileText,
    desc: 'Full-spectrum laboratory blood tests, digital radiology reports, instant PDF downloads, and verified digital doctor signatures.',
    features: ['Instant Pathology Reports', 'Digital X-Ray / Scan Logs', 'Printable Medical Summaries'],
  },
];

const faqItems = [
  {
    question: 'How do I book an appointment with a doctor at CareSync?',
    answer: 'Booking an appointment is simple! Click on "Book Appointment" or "Sign In", select your preferred doctor or specialty, choose an available time slot, and confirm. You will receive an instant digital confirmation receipt.',
  },
  {
    question: 'Can I access and download my medical reports online?',
    answer: 'Yes! All laboratory reports, vital assessments, and consultation summaries are securely stored under your Patient Health Portal. You can inspect or download printable PDF reports anytime.',
  },
  {
    question: 'What are the clinic operating hours and emergency support?',
    answer: 'CareSync Multi-Specialty Clinic operates Monday to Saturday from 8:00 AM to 8:00 PM. Our 24/7 emergency response desk and triage services remain active round-the-clock.',
  },
  {
    question: 'Are digital prescriptions issued by CareSync valid at all pharmacies?',
    answer: 'Yes! Every digital prescription created on CareSync contains complete dosage schedules, treatment durations, and a verified physician digital signature seal valid across all accredited pharmacies.',
  },
  {
    question: 'How does CareSync ensure the privacy of my health data?',
    answer: 'CareSync adheres to 256-bit AES military-grade encryption and HIPAA data compliance standards, ensuring your private medical history is accessible only by authorized care teams.',
  },
];

function Home() {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? -1 : index);
  };

  return (
    <div className="landing-home-page fade-up">
      {/* Top Header Navbar */}
      <header className="home-navbar home-navbar-bold">
        <div className="home-nav-container">
          <Link className="brand dark-brand" to="/">
            <span className="brand-mark">
              <HeartIcon />
            </span>
            <span>Care<span>Sync</span></span>
          </Link>

          <nav className="home-nav-links dark-links">
            <a href="#about">About Us</a>
            <a href="#services">Services</a>
            <a href="#doctors">Specialists</a>
            <a href="#facilities">Facilities</a>
            <a href="#faqs">FAQs</a>
          </nav>

          <div className="home-nav-actions">
            <Link to="/login" className="secondary-button-sm light-outlined">
              <span>Sign In</span>
            </Link>
            <Link to="/register" className="primary-button-sm mint-glow-btn">
              <span>Book Appointment</span> <ArrowRight className="icon-xs inline-icon" />
            </Link>
          </div>
        </div>
      </header>

      {/* 100vh Full Screen Bold Showcase Hero Section */}
      <section className="home-hero-bold">
        <div className="hero-bold-container fade-up stagger-1">
          <div className="hero-content-bold">
            <div className="eyebrow-bold-chip">
              <Sparkles className="icon-xs text-mint inline-icon" /> CONNECTED CARE, MADE SIMPLE
            </div>
            <h1 className="hero-title-bold">
              Every patient deserves <em>your best day.</em>
            </h1>
            <p className="hero-desc-bold">
              Bring appointments, medical records, digital prescriptions, live queue caller desk, and care teams together in one calm, secure workspace.
            </p>

            <div className="hero-actions">
              <Link to="/register" className="primary-button mint-glow-cta">
                <span>Book Doctor Appointment</span> <ArrowRight className="icon-sm" />
              </Link>
              <a href="#services" className="secondary-button light-glass-btn">
                <span>Explore Medical Services</span>
              </a>
            </div>

            <div className="hero-stats-bar dark-stats">
              <div className="hero-stat-item">
                <strong>15,000+</strong>
                <small>Happy Patients Served</small>
              </div>
              <div className="hero-stat-divider dark-divider" />
              <div className="hero-stat-item">
                <strong>45+</strong>
                <small>Specialist Doctors</small>
              </div>
              <div className="hero-stat-divider dark-divider" />
              <div className="hero-stat-item">
                <strong>4.9 / 5.0</strong>
                <small><Star className="icon-xs text-amber inline-icon" /> Patient Rating</small>
              </div>
            </div>
          </div>

          {/* Bold Showcase Glass Card */}
          <div className="hero-preview-wrapper pop-scale stagger-2">
            <div className="home-glass-card">
              <div className="glass-card-header">
                <div className="glass-avatars">
                  <span>AP</span>
                  <span>AS</span>
                  <span>PN</span>
                  <b>+14</b>
                </div>
                <div className="glass-header-text">
                  <strong>Care, in perfect rhythm</strong>
                  <small>Trusted by modern clinics every day</small>
                </div>
                <i className="pulse-dot" />
              </div>

              <div className="glass-card-vitals">
                <div className="vital-glass-box">
                  <small>Blood Pressure</small>
                  <strong>118/76 mmHg</strong>
                </div>
                <div className="vital-glass-box">
                  <small>Pulse Rate</small>
                  <strong>72 bpm</strong>
                </div>
                <div className="vital-glass-box">
                  <small>Live Queue</small>
                  <strong className="text-mint">04 Patients</strong>
                </div>
              </div>

              <div className="glass-queue-snippet">
                <div className="glass-snippet-row">
                  <span className="token-badge-glass">T-01</span>
                  <div className="snippet-meta">
                    <strong>Ananya Patel</strong>
                    <small>General Checkup • Cabinet 102</small>
                  </div>
                  <span className="status-badge status-in-consultation">Consulting</span>
                </div>
                <div className="glass-snippet-row">
                  <span className="token-badge-glass">T-02</span>
                  <div className="snippet-meta">
                    <strong>Rohan Mehta</strong>
                    <small>Follow-up Visit • Cabinet 105</small>
                  </div>
                  <span className="status-badge status-next-up">Next Up</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ambient Animated Orbs */}
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="plus plus-one">+</div>
        <div className="plus plus-two">+</div>
      </section>

      {/* About Us Section (Height Aligned to Image Showcase) */}
      <section className="home-section" id="about">
        <div className="about-split-container fade-up stagger-1">
          {/* Left Column: Clinic Image Showcase */}
          <div className="about-media-col pop-scale">
            <div className="about-img-wrap">
              <img 
                src="/assets/clinic_about_showcase.png" 
                alt="CareSync Multi-Specialty Clinic Environment" 
                className="about-showcase-img"
              />
              <div className="about-experience-badge">
                <strong>15+ Years</strong>
                <small>Of Clinical Excellence</small>
              </div>
            </div>
          </div>

          {/* Right Column: Height-Aligned Text & Compact Features */}
          <div className="about-text-col">
            <p className="eyebrow">ABOUT CARESYNC CLINIC</p>
            <h2>15+ Years of Compassionate, Patient-Centered Healthcare</h2>
            <p className="about-lead">
              CareSync Multi-Specialty Clinic brings together leading specialist doctors and modern diagnostic technology to make healthcare calm, accessible, and seamless.
            </p>

            <div className="about-features-list">
              {aboutHighlights.map((item) => {
                const ItemIcon = item.Icon;
                return (
                  <div className="about-list-item" key={item.title}>
                    <div className="about-list-icon">
                      <ItemIcon className="icon-sm text-teal" />
                    </div>
                    <div>
                      <strong>{item.title}</strong>
                      <small>{item.desc}</small>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Healthcare Services Grid */}
      <section className="home-section bg-mint-tint" id="services">
        <div className="section-heading-center fade-up">
          <p className="eyebrow">OUR SPECIALIZED DEPARTMENTS</p>
          <h2>Comprehensive Healthcare Services</h2>
          <p className="section-subtext">Designed to provide holistic medical care across major specialties for patients of all ages.</p>
        </div>

        <div className="features-grid-landing">
          {healthcareServices.map((service, index) => {
            const ServiceIcon = service.Icon;
            const staggerClass = `stagger-${(index % 5) + 1}`;
            return (
              <div className={`feature-item-card fade-up ${staggerClass}`} key={service.title}>
                <div className="feature-icon-box">
                  <ServiceIcon className="icon-md text-teal" />
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>

                <ul className="service-feature-list">
                  {service.features.map((feat) => (
                    <li key={feat}>
                      <Check className="icon-xs text-mint inline-icon" /> {feat}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Our Specialist Doctors Grid */}
      <section className="home-section" id="doctors">
        <div className="section-heading-center fade-up">
          <p className="eyebrow">MEDICAL EXPERTS</p>
          <h2>Meet Our Specialist Doctors</h2>
          <p className="section-subtext">Experienced, board-certified physicians committed to providing world-class care.</p>
        </div>

        <div className="doctors-grid-landing">
          {doctorsList.map((doc, index) => {
            const staggerClass = `stagger-${(index % 4) + 1}`;
            return (
              <div className={`doctor-profile-card fade-up ${staggerClass}`} key={doc.name}>
                <div className="doctor-card-top">
                  <span className={`avatar avatar-lg avatar-${doc.color}`}>{doc.avatar}</span>
                  <div className="doctor-rating-badge">
                    <Star className="icon-xs text-amber" /> <span>{doc.rating}</span>
                    <small>({doc.reviews})</small>
                  </div>
                </div>

                <div className="doctor-card-body">
                  <h3>{doc.name}</h3>
                  <p className="doctor-title">{doc.title}</p>
                  <p className="doctor-degree">{doc.degree}</p>
                  <span className="doctor-exp-chip">{doc.exp}</span>

                  <div className="doctor-specialty-tag">
                    <Stethoscope className="icon-xs text-mint inline-icon" />
                    <span>{doc.specialty}</span>
                  </div>

                  <div className="doctor-meta-bar">
                    <span className="doctor-fee-badge">
                      <IndianRupee className="icon-xs" /> {doc.fee} Consultation
                    </span>
                    <span className="doctor-status-pill">
                      <i className="pulse-dot-mini" /> {doc.status}
                    </span>
                  </div>
                </div>

                <div className="doctor-card-footer">
                  <Link to="/register" className="primary-button-sm full-width">
                    <span>Book Consultation</span> <ArrowRight className="icon-xs" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Clinic Facilities Section */}
      <section className="home-section bg-mint-tint" id="facilities">
        <div className="section-heading-center fade-up">
          <p className="eyebrow">MODERN INFRASTRUCTURE</p>
          <h2>Advanced Clinic Facilities</h2>
          <p className="section-subtext">Equipped with state-of-the-art diagnostic, surgical, and therapeutic technology.</p>
        </div>

        <div className="facilities-grid">
          <div className="facility-card fade-up stagger-1">
            <div className="facility-icon-wrap"><Building2 className="icon-md text-teal" /></div>
            <h4>Diagnostic Pathology & Radiology</h4>
            <p>High-precision automated blood analyzers, digital X-Ray, and ultrasound imaging for rapid diagnostic turnaround.</p>
          </div>

          <div className="facility-card fade-up stagger-2">
            <div className="facility-icon-wrap"><Pill className="icon-md text-teal" /></div>
            <h4>In-House Digital Pharmacy</h4>
            <p>Fully stocked pharmacy with verified prescription dispensing, direct E-prescription sync, and patient counseling.</p>
          </div>

          <div className="facility-card fade-up stagger-3">
            <div className="facility-icon-wrap"><Calendar className="icon-md text-teal" /></div>
            <h4>Ergonomic Consultation Suites</h4>
            <p>Private, sound-proof doctor consultation cabinets designed for patient comfort and confidential clinical evaluation.</p>
          </div>

          <div className="facility-card fade-up stagger-4">
            <div className="facility-icon-wrap"><HeartPulse className="icon-md text-teal" /></div>
            <h4>Emergency Triage & Day Care</h4>
            <p>Immediate acute care monitoring, minor procedure suites, oxygen support, and observation beds.</p>
          </div>
        </div>
      </section>

      {/* Interactive FAQ Section */}
      <section className="home-section" id="faqs">
        <div className="section-heading-center fade-up">
          <p className="eyebrow">FREQUENTLY ASKED QUESTIONS</p>
          <h2>Got Questions? We’ve Got Answers</h2>
          <p className="section-subtext">Find quick answers to common questions about appointments, reports, and services.</p>
        </div>

        <div className="faq-container fade-up stagger-1">
          {faqItems.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div 
                key={faq.question}
                className={`faq-item ${isOpen ? 'open' : ''}`}
                onClick={() => toggleFaq(index)}
              >
                <div className="faq-header">
                  <h3>{faq.question}</h3>
                  <button type="button" className="faq-toggle-btn" aria-label="Toggle answer">
                    {isOpen ? <ChevronUp className="icon-sm" /> : <ChevronDown className="icon-sm" />}
                  </button>
                </div>
                {isOpen && (
                  <div className="faq-answer fade-in">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Call To Action Banner */}
      <section className="home-cta-banner pop-scale">
        <h2>Experience Better Healthcare Today</h2>
        <p>Book a consultation with our top specialists or log in to manage your appointments and reports.</p>
        <div className="cta-buttons">
          <Link to="/register" className="primary-button mint-glow-cta">
            <span>Book Doctor Appointment</span> <ArrowRight className="icon-sm" />
          </Link>
          <Link to="/login" className="secondary-button light-glass-btn">
            <span>Patient Sign In</span>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-container">
          <div className="footer-col-brand">
            <Link className="brand" to="/">
              <span className="brand-mark"><HeartIcon /></span>
              <span>Care<span>Sync</span></span>
            </Link>
            <p>CareSync Multi-Specialty Clinic • Integrated healthcare systems for patients, doctors, and clinic staff.</p>
            <div className="footer-contact-info">
              <span><MapPin className="icon-xs inline-icon text-mint" /> 102 Health Avenue, Medical Zone, Mumbai, MH</span>
              <span><Phone className="icon-xs inline-icon text-mint" /> +91 (022) 2890-4411 / 98765 43210</span>
              <span><Mail className="icon-xs inline-icon text-mint" /> contact@caresync-clinic.com</span>
            </div>
            <small>© 2026 CareSync Healthcare System • All rights reserved.</small>
          </div>

          <div className="footer-col">
            <strong>Navigation</strong>
            <a href="#about">About Clinic</a>
            <a href="#services">Healthcare Services</a>
            <a href="#doctors">Specialist Doctors</a>
            <a href="#facilities">Facilities</a>
            <a href="#faqs">FAQs</a>
          </div>

          <div className="footer-col">
            <strong>Patient Access</strong>
            <Link to="/login">Patient Sign In</Link>
            <Link to="/register">Book Appointment</Link>
            <Link to="/portal">Workspace Switcher</Link>
          </div>

          <div className="footer-col">
            <strong>Quality & Security</strong>
            <span><CheckCircle2 className="icon-xs inline-icon text-mint" /> NABH Accredited</span>
            <span><ShieldCheck className="icon-xs inline-icon text-mint" /> 256-Bit Encrypted</span>
            <span><Clock className="icon-xs inline-icon text-mint" /> 24/7 Triage Support</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
