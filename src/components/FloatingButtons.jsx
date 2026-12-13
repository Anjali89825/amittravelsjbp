import { useState, useEffect } from 'react'
import { Phone, MessageCircle, CalendarCheck, X } from 'lucide-react'
import { telLink, whatsappLink } from '../lib/supabase'
import BookingForm from './BookingForm'
import { requestBooking } from '../lib/booking'

export default function FloatingButtons() {
  const [showBooking, setShowBooking] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const open = () => setShowBooking(true)
    window.addEventListener('open-booking', open)
    return () => window.removeEventListener('open-booking', open)
  }, [])

  const handleBook = () => {
    requestBooking()
  }

  return (
    <>
      <div className={`floating-btns ${visible ? 'show' : ''}`}>
        <a href={whatsappLink()} target="_blank" rel="noopener" className="float-btn float-wa" aria-label="WhatsApp">
          <MessageCircle size={24} />
          <span className="float-tooltip">Chat on WhatsApp</span>
        </a>
        <a href={telLink()} className="float-btn float-call" aria-label="Call">
          <Phone size={24} />
          <span className="float-tooltip">Call Now</span>
        </a>
        <button onClick={handleBook} className="float-btn float-book" aria-label="Book Now">
          <CalendarCheck size={24} />
          <span className="float-tooltip">Book a Taxi</span>
        </button>
      </div>

      {showBooking && (
        <div className="booking-modal-overlay" onClick={() => setShowBooking(false)}>
          <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
            <button className="booking-modal-close" onClick={() => setShowBooking(false)}>
              <X size={20} />
            </button>
            <BookingForm />
          </div>
        </div>
      )}

      <style>{`
        .floating-btns {
          position: fixed;
          right: 20px;
          bottom: 80px;
          z-index: 998;
          display: flex;
          flex-direction: column;
          gap: 12px;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s;
        }
        .floating-btns.show { opacity: 1; pointer-events: auto; }
        .float-btn {
          width: 52px; height: 52px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          color: var(--white);
          box-shadow: var(--shadow-lg);
          transition: all 0.3s;
          position: relative;
          cursor: pointer;
        }
        .float-btn:hover { transform: scale(1.1); }
        .float-wa { background: var(--green-500); animation: pulse 2s infinite; }
        .float-call { background: var(--navy-800); }
        .float-book { background: var(--gold-500); color: var(--navy-900); }
        .float-tooltip {
          position: absolute;
          right: 62px;
          top: 50%;
          transform: translateY(-50%);
          background: var(--navy-900);
          color: var(--white);
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 600;
          white-space: nowrap;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.2s;
        }
        .float-btn:hover .float-tooltip { opacity: 1; }
        @media (max-width: 768px) {
          .floating-btns { bottom: 74px; right: 16px; }
          .float-tooltip { display: none; }
          .float-btn { width: 48px; height: 48px; }
        }
        .booking-modal-overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(0,0,0,0.6);
          z-index: 1100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: fadeIn 0.2s;
        }
        .booking-modal {
          position: relative;
          max-width: 500px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
        }
        .booking-modal-close {
          position: absolute;
          top: 12px; right: 12px;
          z-index: 1;
          width: 36px; height: 36px;
          border-radius: 50%;
          background: var(--gray-100);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          color: var(--gray-600);
        }
        .booking-modal-close:hover { background: var(--gray-200); }
      `}</style>
    </>
  )
}
