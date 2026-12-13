import { Link } from 'react-router-dom'
import { Phone, MapPin, Clock, Car, Mail } from 'lucide-react'
import { telLink, BUSINESS_ADDRESS, BUSINESS_NAME, BUSINESS_WEBSITE, PHONE_NUMBER } from '../lib/supabase'

const services = ['Taxi Service', 'Car Rental', 'Outstation Taxi', 'Airport Transfer', 'Railway Transfer', 'Tempo Traveller', 'Urbania', 'Corporate Travel', 'Wedding Travel']
const routes = ['Jabalpur → Kanha', 'Jabalpur → Bandhavgarh', 'Jabalpur → Pachmarhi', 'Jabalpur → Amarkantak', 'Jabalpur → Khajuraho', 'Jabalpur → Pench', 'Jabalpur → Ayodhya', 'Jabalpur → Kashi']

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-icon"><Car size={20} /></div>
              <div>
                <span className="footer-name">AMIT TRAVELS</span>
                <span className="footer-sub">Car Rental & Taxi Service in Jabalpur</span>
              </div>
            </div>
            <p>Safe, comfortable & reliable taxi services for local and outstation travel. Book with confidence — 5.0 Google Rating with 222+ reviews.</p>
            <div className="footer-rating">
              <span className="footer-stars">★★★★★</span>
              <span>5.0 · 222+ Google Reviews</span>
            </div>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {services.map((s) => <li key={s}><Link to="/services">{s}</Link></li>)}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Popular Routes</h4>
            <ul>
              {routes.map((r) => <li key={r}><Link to="/destinations">{r}</Link></li>)}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul className="footer-contact-list">
              <li><Phone size={15} /> <a href={telLink()}>{PHONE_NUMBER}</a></li>
              <li><MapPin size={15} /> <span>{BUSINESS_ADDRESS}</span></li>
              <li><Clock size={15} /> <span>Open 24 Hours</span></li>
              <li><Mail size={15} /> <a href={`https://${BUSINESS_WEBSITE}`}>{BUSINESS_WEBSITE}</a></li>
            </ul>
            <a href={telLink()} className="btn btn-gold btn-sm footer-call-btn">
              <Phone size={16} /> Call Now
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_NAME} – Car Rental in Jabalpur. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/">Home</Link>
            <Link to="/services">Services</Link>
            <Link to="/fleet">Fleet</Link>
            <Link to="/contact">Contact</Link>
            <a href="#/admin">Admin</a>
          </div>
        </div>
      </div>
      <style>{`
        .footer {
          background: var(--navy-900);
          color: var(--gray-300);
          padding: 60px 0 24px;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
          gap: 40px;
          margin-bottom: 40px;
        }
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }
        .footer-logo-icon {
          width: 40px; height: 40px;
          background: var(--gold-500);
          color: var(--navy-900);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
        }
        .footer-name {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.1rem;
          color: var(--white);
          display: block;
          line-height: 1;
        }
        .footer-sub {
          font-size: 0.7rem;
          color: var(--gold-400);
          font-weight: 500;
        }
        .footer-brand p {
          font-size: 0.85rem;
          color: var(--gray-400);
          margin-bottom: 16px;
          line-height: 1.6;
        }
        .footer-rating {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
        }
        .footer-stars { color: var(--gold-500); letter-spacing: 2px; }
        .footer-col h4 {
          color: var(--white);
          margin-bottom: 16px;
          font-size: 1rem;
        }
        .footer-col ul { list-style: none; }
        .footer-col ul li { margin-bottom: 8px; }
        .footer-col ul li button, .footer-col ul li a {
          color: var(--gray-400);
          font-size: 0.85rem;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          transition: color 0.2s;
          text-align: left;
        }
        .footer-col ul li button:hover, .footer-col ul li a:hover {
          color: var(--gold-400);
        }
        .footer-contact-list li {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          color: var(--gray-400);
          font-size: 0.85rem;
        }
        .footer-contact-list li svg { color: var(--gold-500); margin-top: 2px; flex-shrink: 0; }
        .footer-call-btn { margin-top: 14px; }
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.08);
          padding-top: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }
        .footer-bottom p { font-size: 0.8rem; color: var(--gray-500); }
        .footer-bottom-links {
          display: flex;
          gap: 16px;
        }
        .footer-bottom-links button, .footer-bottom-links a {
          font-size: 0.8rem;
          color: var(--gray-400);
          background: none;
          border: none;
          cursor: pointer;
          transition: color 0.2s;
        }
        .footer-bottom-links button:hover, .footer-bottom-links a:hover { color: var(--gold-400); }
        @media (max-width: 800px) {
          .footer-grid { grid-template-columns: 1fr 1fr; gap: 30px; }
        }
        @media (max-width: 500px) {
          .footer-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </footer>
  )
}
