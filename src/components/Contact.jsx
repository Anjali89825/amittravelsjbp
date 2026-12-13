import { Phone, MapPin, Clock, Globe, MessageCircle } from 'lucide-react'
import { telLink, whatsappLink, BUSINESS_ADDRESS, BUSINESS_WEBSITE, PHONE_NUMBER } from '../lib/supabase'
import BookingForm from './BookingForm'

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">Get In Touch</span>
          <h2>Contact Amit Travels</h2>
          <p className="subtitle">We're available 24/7 for your travel needs</p>
        </div>
        <div className="contact-grid">
          <div className="contact-info reveal">
            <div className="contact-card">
              <div className="contact-icon"><MapPin size={20} /></div>
              <div>
                <h4>Address</h4>
                <p>{BUSINESS_ADDRESS}</p>
              </div>
            </div>
            <div className="contact-card">
              <div className="contact-icon"><Phone size={20} /></div>
              <div>
                <h4>Phone</h4>
                <a href={telLink()}>{PHONE_NUMBER}</a>
              </div>
            </div>
            <div className="contact-card">
              <div className="contact-icon"><Clock size={20} /></div>
              <div>
                <h4>Business Hours</h4>
                <p>Open 24 Hours</p>
              </div>
            </div>
            <div className="contact-card">
              <div className="contact-icon"><Globe size={20} /></div>
              <div>
                <h4>Website</h4>
                <a href={`https://${BUSINESS_WEBSITE}`}>{BUSINESS_WEBSITE}</a>
              </div>
            </div>
            <div className="contact-actions">
              <a href={telLink()} className="btn btn-navy"><Phone size={18} /> Call Now</a>
              <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-green"><MessageCircle size={18} /> WhatsApp</a>
            </div>
            <div className="contact-map">
              <iframe
                title="Amit Travels Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3668.2882602785317!2d79.96734268153367!3d23.159677025131746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86d5b58751c0fdd9%3A0xba37311d562a0344!2sAmit%20Travels-Car%20Rental%20In%20Jabalpur!5e0!3m2!1sen!2sin!4v1791629219147!5m2!1sen!2sin"
                width="100%"
                height="250"
                style={{ border: 0, borderRadius: 'var(--radius-md)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <div className="contact-form-wrap reveal">
            <h3>Send Us a Message</h3>
            <p className="cf-sub">Fill out the form and we'll get back to you immediately.</p>
            <BookingForm compact source="website" />
          </div>
        </div>
      </div>
      <style>{`
        .contact-section { background: var(--gray-50); }
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          align-items: start;
        }
        .contact-info { display: flex; flex-direction: column; gap: 16px; }
        .contact-card {
          display: flex;
          gap: 14px;
          background: var(--white);
          padding: 18px 20px;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          align-items: flex-start;
        }
        .contact-icon {
          width: 44px; height: 44px;
          background: var(--navy-800);
          color: var(--gold-500);
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .contact-card h4 { margin-bottom: 2px; }
        .contact-card p, .contact-card a { font-size: 0.875rem; color: var(--gray-600); }
        .contact-card a:hover { color: var(--gold-600); }
        .contact-actions { display: flex; gap: 10px; }
        .contact-actions .btn { flex: 1; }
        .contact-map { margin-top: 4px; }
        .contact-form-wrap {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 32px;
          box-shadow: var(--shadow-lg);
        }
        .contact-form-wrap h3 { margin-bottom: 4px; }
        .cf-sub { color: var(--gray-500); font-size: 0.875rem; margin-bottom: 20px; }
        @media (max-width: 800px) {
          .contact-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}
