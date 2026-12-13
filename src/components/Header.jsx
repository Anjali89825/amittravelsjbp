import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Phone, MessageCircle, Menu, X } from 'lucide-react'
import { telLink, whatsappLink } from '../lib/supabase'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Our Fleet', to: '/fleet' },
  { label: 'Urbania', to: '/urbania' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Packages', to: '/packages' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = () => {
    setMenuOpen(false)
  }

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="logo-block" onClick={handleNav}>
            <img src="/logo.png" alt="Amit Travels logo" className="logo-img" />
            <div className="logo-text">
              <span className="logo-name">AMIT TRAVELS</span>
              <span className="logo-sub">Car Rental & Taxi Service</span>
            </div>
          </Link>

          <nav className={`nav-menu ${menuOpen ? 'open' : ''}`}>
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={handleNav}
              >
                {item.label}
              </Link>
            ))}
            <div className="nav-cta-mobile">
              <a href={telLink()} className="btn btn-navy btn-sm">Call Now</a>
              <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-green btn-sm">WhatsApp</a>
            </div>
          </nav>

          <div className="header-cta">
            <a href={telLink()} className="btn btn-outline btn-sm header-call">
              <Phone size={16} /> Call
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-green btn-sm header-wa">
              <MessageCircle size={16} /> WhatsApp
            </a>
            <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>
      <style>{`
        .site-header {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          padding: 12px 0;
          background: transparent;
          transition: all 0.3s ease;
        }
        .site-header.scrolled {
          background: rgba(6, 26, 46, 0.97);
          backdrop-filter: blur(12px);
          box-shadow: 0 4px 30px rgba(0,0,0,0.2);
          padding: 8px 0;
        }
        .header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }
        .logo-block {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }
        .logo-img {
          width: 44px; height: 44px;
          border-radius: 10px;
          object-fit: cover;
          flex-shrink: 0;
        }
        .logo-text { display: flex; flex-direction: column; }
        .logo-name {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.1rem;
          color: var(--white);
          letter-spacing: -0.5px;
          line-height: 1;
        }
        .logo-sub {
          font-size: 0.7rem;
          color: var(--gold-400);
          font-weight: 500;
          line-height: 1.4;
        }
        .nav-menu {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .nav-menu a {
          padding: 8px 12px;
          font-size: 0.875rem;
          font-weight: 500;
          color: rgba(255,255,255,0.85);
          border-radius: 8px;
          transition: all 0.2s;
        }
        .nav-menu a:hover {
          color: var(--gold-400);
          background: rgba(255,255,255,0.08);
        }
        .header-cta {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }
        .header-call { color: var(--white); border-color: rgba(255,255,255,0.3); }
        .header-call:hover { background: rgba(255,255,255,0.1); }
        .hamburger {
          display: none;
          color: var(--white);
          padding: 4px;
        }
        .nav-cta-mobile { display: none; }

        @media (max-width: 1100px) {
          .nav-menu { gap: 2px; }
          .nav-menu a { padding: 8px 8px; font-size: 0.8rem; }
        }
        @media (max-width: 960px) {
          .hamburger { display: block; }
          .header-call, .header-wa { display: none; }
          .nav-menu {
            position: fixed;
            top: 0; right: -100%;
            width: 300px;
            height: 100vh;
            background: var(--navy-900);
            flex-direction: column;
            align-items: stretch;
            padding: 80px 24px 24px;
            gap: 4px;
            transition: right 0.3s ease;
            box-shadow: -8px 0 40px rgba(0,0,0,0.3);
            overflow-y: auto;
          }
          .nav-menu.open { right: 0; }
          .nav-menu a {
            padding: 14px 16px;
            font-size: 1rem;
            border-radius: 10px;
          }
          .nav-cta-mobile {
            display: flex;
            gap: 10px;
            margin-top: 20px;
          }
          .nav-cta-mobile .btn { flex: 1; }
        }
        @media (max-width: 480px) {
          .logo-sub { display: none; }
          .logo-name { font-size: 1rem; }
        }
      `}</style>
    </>
  )
}
