import { MessageCircle, Phone, FileText } from 'lucide-react'
import { whatsappLink, telLink } from '../lib/supabase'
import { requestBooking } from '../lib/booking'

export default function FinalCTA() {
  return (
    <section className="final-cta-section">
      <div className="cta-bg">
        <img src="https://images.pexels.com/photos/14815134/pexels-photo-14815134.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="Highway travel at dusk" />
        <div className="cta-overlay" />
      </div>
      <div className="container cta-content reveal visible">
        <h2>Ready to Travel?</h2>
        <p>Book a comfortable taxi, Tempo Traveller or Urbania with Amit Travels Jabalpur.</p>
        <div className="cta-buttons">
          <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-green btn-lg">
            <MessageCircle size={20} /> Book on WhatsApp
          </a>
          <a href={telLink()} className="btn btn-gold btn-lg">
            <Phone size={20} /> Call Us Now
          </a>
          <button className="btn btn-outline-light btn-lg" onClick={requestBooking}>
            <FileText size={20} /> Get a Quote
          </button>
        </div>
      </div>
      <style>{`
        .final-cta-section {
          position: relative;
          padding: 80px 0;
          overflow: hidden;
        }
        .cta-bg {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          z-index: 0;
        }
        .cta-bg img { width: 100%; height: 100%; object-fit: cover; }
        .cta-overlay {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(135deg, rgba(6,26,46,0.95), rgba(12,39,66,0.9));
        }
        .cta-content {
          position: relative;
          z-index: 1;
          text-align: center;
        }
        .cta-content h2 { color: var(--white); margin-bottom: 12px; }
        .cta-content p { color: rgba(255,255,255,0.85); font-size: 1.1rem; margin-bottom: 30px; }
        .cta-buttons {
          display: flex;
          gap: 14px;
          justify-content: center;
          flex-wrap: wrap;
        }
        @media (max-width: 600px) {
          .cta-buttons { flex-direction: column; }
          .cta-buttons .btn { width: 100%; }
        }
      `}</style>
    </section>
  )
}
