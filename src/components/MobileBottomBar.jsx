import { Phone, MessageCircle, CalendarCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { telLink, whatsappLink } from '../lib/supabase'

export default function MobileBottomBar() {
  const navigate = useNavigate()
  return (
    <>
      <div className="mobile-bottom-bar">
        <a href={telLink()} className="mbb-btn">
          <Phone size={20} />
          <span>Call</span>
        </a>
        <a href={whatsappLink()} target="_blank" rel="noopener" className="mbb-btn">
          <MessageCircle size={20} />
          <span>WhatsApp</span>
        </a>
        <button onClick={() => navigate('/contact')} className="mbb-btn mbb-book">
          <CalendarCheck size={20} />
          <span>Book Now</span>
        </button>
      </div>
      <style>{`
        .mobile-bottom-bar {
          display: none;
          position: fixed;
          bottom: 0; left: 0; right: 0;
          z-index: 999;
          background: var(--navy-900);
          box-shadow: 0 -4px 20px rgba(0,0,0,0.2);
        }
        .mbb-btn {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 10px 4px;
          color: var(--white);
          font-size: 0.75rem;
          font-weight: 600;
          border: none;
          background: none;
          cursor: pointer;
          transition: background 0.2s;
        }
        .mbb-btn:active { background: rgba(255,255,255,0.1); }
        .mbb-book { color: var(--gold-400); }
        @media (max-width: 768px) {
          .mobile-bottom-bar { display: flex; }
        }
      `}</style>
    </>
  )
}
