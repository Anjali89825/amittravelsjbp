import { Star, Shield, Clock, Users, MessageCircle, MapPin } from 'lucide-react'
import { whatsappLink } from '../lib/supabase'
import BookingForm from './BookingForm'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        <img src="https://images.pexels.com/photos/37955325/pexels-photo-37955325.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="Premium taxi service on highway at sunset" />
        <div className="hero-overlay" />
      </div>
      <div className="container hero-content">
        <div className="hero-text reveal visible">
          <span className="hero-eyebrow">
            <MapPin size={14} /> Jabalpur, Madhya Pradesh
          </span>
          <h1>Best Taxi & Car Rental<br/>Service in <span className="gold-text">Jabalpur</span></h1>
          <p className="hero-sub">Safe, Comfortable & Reliable Taxi Services for Local and Outstation Travel</p>
          <div className="hero-badges">
            <div className="hero-badge"><Star size={16} className="star" /> 5.0 Google Rating</div>
            <div className="hero-badge"><Users size={16} /> 222+ Google Reviews</div>
            <div className="hero-badge"><Clock size={16} /> 24/7 Service</div>
            <div className="hero-badge"><Shield size={16} /> Experienced Drivers</div>
          </div>
          <div className="hero-cta">
            <button className="btn btn-gold btn-lg" onClick={() => document.getElementById('booking-form-section')?.scrollIntoView({ behavior: 'smooth' })}>
              Book a Taxi
            </button>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-green btn-lg">
              <MessageCircle size={20} /> WhatsApp Now
            </a>
          </div>
        </div>
        <div className="hero-form-wrap reveal visible">
          <div id="booking-form-section">
            <BookingForm />
          </div>
        </div>
      </div>
      <style>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 100px 0 60px;
          overflow: hidden;
        }
        .hero-bg {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          z-index: 0;
        }
        .hero-bg img {
          width: 100%; height: 100%;
          object-fit: cover;
        }
        .hero-overlay {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(135deg, rgba(6,26,46,0.92) 0%, rgba(12,39,66,0.85) 50%, rgba(6,26,46,0.7) 100%);
        }
        .hero-content {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 40px;
          align-items: center;
          width: 100%;
        }
        .hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(245,179,1,0.15);
          color: var(--gold-400);
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          margin-bottom: 20px;
        }
        .hero-text h1 {
          color: var(--white);
          margin-bottom: 16px;
        }
        .gold-text { color: var(--gold-500); }
        .hero-sub {
          color: rgba(255,255,255,0.85);
          font-size: 1.15rem;
          margin-bottom: 28px;
          max-width: 500px;
        }
        .hero-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 32px;
        }
        .hero-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.15);
          color: var(--white);
          padding: 8px 14px;
          border-radius: 20px;
          font-size: 0.825rem;
          font-weight: 500;
        }
        .hero-badge .star { color: var(--gold-400); fill: var(--gold-400); }
        .hero-cta {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }
        .hero-form-wrap { max-width: 480px; width: 100%; justify-self: end; }
        @media (max-width: 900px) {
          .hero-content { grid-template-columns: 1fr; gap: 30px; }
          .hero-form-wrap { justify-self: center; }
          .hero { min-height: auto; padding: 120px 0 40px; }
        }
        @media (max-width: 600px) {
          .hero-sub { font-size: 1rem; }
          .hero-cta .btn { flex: 1; }
        }
      `}</style>
    </section>
  )
}
