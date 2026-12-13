import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { Car, LayoutDashboard, Users, MapPin, Package, FileText, Star, BriefcaseBusiness, CalendarClock, LogOut, Menu, X } from 'lucide-react'
import AdminLogin from './AdminLogin'
import Dashboard from './pages/Dashboard'
import Leads from './pages/Leads'
import Fleet from './pages/Fleet'
import Destinations from './pages/Destinations'
import Packages from './pages/Packages'
import Blog from './pages/Blog'
import Reviews from './pages/Reviews'
import Jobs from './pages/Jobs'
import Schedules from './pages/Schedules'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'leads', label: 'Leads & Bookings', icon: Users },
  { id: 'fleet', label: 'Fleet', icon: Car },
  { id: 'destinations', label: 'Destinations', icon: MapPin },
  { id: 'packages', label: 'Tour Packages', icon: Package },
  { id: 'blog', label: 'Blog', icon: FileText },
  { id: 'reviews', label: 'Reviews', icon: Star },
  { id: 'jobs', label: 'Jobs', icon: BriefcaseBusiness },
  { id: 'schedules', label: 'Schedules', icon: CalendarClock },
]

export default function AdminApp() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    let mounted = true

    const verifyAdmin = async (nextSession) => {
      if (!nextSession) {
        if (mounted) {
          setSession(null)
          setLoading(false)
        }
        return
      }

      const { data: isAdmin, error } = await supabase.rpc('is_admin')
      if (mounted) {
        setSession(!error && isAdmin ? nextSession : null)
        setLoading(false)
      }
    }

    supabase.auth.getSession().then(({ data }) => verifyAdmin(data.session))
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setTimeout(() => verifyAdmin(nextSession), 0)
    })

    return () => {
      mounted = false
      listener.subscription.unsubscribe()
    }
  }, [])

  const handleLogin = async (nextSession) => {
    const { data: isAdmin, error } = await supabase.rpc('is_admin')
    if (error || !isAdmin) {
      await supabase.auth.signOut()
      setSession(null)
      return false
    }
    setSession(nextSession)
    return true
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setSession(null)
  }

  if (loading) {
    return <div className="admin-loading">Loading...</div>
  }

  if (!session) {
    return <AdminLogin onLogin={handleLogin} />
  }

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <Dashboard />
      case 'leads': return <Leads />
      case 'fleet': return <Fleet />
      case 'destinations': return <Destinations />
      case 'packages': return <Packages />
      case 'blog': return <Blog />
      case 'reviews': return <Reviews />
      case 'jobs': return <Jobs />
      case 'schedules': return <Schedules />
      default: return <Dashboard />
    }
  }

  return (
    <div className="admin-layout">
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-header">
          <div className="admin-logo">
            <Car size={20} />
            <span>Amit Travels</span>
          </div>
          <button className="sidebar-close" onClick={() => setSidebarOpen(false)}><X size={18} /></button>
        </div>
        <nav className="admin-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`admin-nav-btn ${page === item.id ? 'active' : ''}`}
              onClick={() => { setPage(item.id); setSidebarOpen(false) }}
            >
              <item.icon size={18} /> {item.label}
            </button>
          ))}
        </nav>
        <button className="admin-logout" onClick={handleLogout}>
          <LogOut size={18} /> Logout
        </button>
      </aside>

      <div className="admin-main">
        <div className="admin-topbar">
          <button className="sidebar-toggle" onClick={() => setSidebarOpen(true)}><Menu size={20} /></button>
          <h1>{navItems.find((n) => n.id === page)?.label || 'Dashboard'}</h1>
        </div>
        <div className="admin-content">
          {renderPage()}
        </div>
      </div>

      <style>{`
        .admin-loading {
          display: flex; align-items: center; justify-content: center;
          height: 100vh;
          font-size: 1.2rem; color: var(--gray-500);
        }
        .admin-layout {
          display: flex;
          min-height: 100vh;
          background: var(--gray-50);
        }
        .admin-sidebar {
          width: 260px;
          background: var(--navy-900);
          color: var(--white);
          display: flex;
          flex-direction: column;
          position: fixed;
          top: 0; left: 0; bottom: 0;
          z-index: 100;
        }
        .admin-sidebar-header {
          padding: 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .admin-logo {
          display: flex; align-items: center; gap: 8px;
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.1rem;
          color: var(--gold-500);
        }
        .sidebar-close { display: none; color: var(--white); background: none; border: none; cursor: pointer; }
        .admin-nav {
          flex: 1;
          padding: 16px 12px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          overflow-y: auto;
        }
        .admin-nav-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 14px;
          border-radius: 10px;
          color: var(--gray-300);
          font-size: 0.9rem;
          font-weight: 500;
          background: none;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
          text-align: left;
        }
        .admin-nav-btn:hover { background: rgba(255,255,255,0.06); color: var(--white); }
        .admin-nav-btn.active { background: var(--gold-500); color: var(--navy-900); }
        .admin-logout {
          margin: 12px;
          padding: 12px 14px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--gray-300);
          background: none;
          border: none;
          cursor: pointer;
          font-size: 0.9rem;
          transition: all 0.2s;
        }
        .admin-logout:hover { background: rgba(239,68,68,0.15); color: var(--red-500); }
        .admin-main {
          flex: 1;
          margin-left: 260px;
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }
        .admin-topbar {
          background: var(--white);
          padding: 16px 24px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: var(--shadow-sm);
          position: sticky;
          top: 0;
          z-index: 50;
        }
        .admin-topbar h1 {
          font-size: 1.3rem;
          color: var(--navy-900);
        }
        .sidebar-toggle { display: none; color: var(--navy-900); background: none; border: none; cursor: pointer; }
        .admin-content { padding: 24px; flex: 1; }
        @media (max-width: 768px) {
          .admin-sidebar { transform: translateX(-100%); transition: transform 0.3s; }
          .admin-sidebar.open { transform: translateX(0); }
          .admin-main { margin-left: 0; }
          .sidebar-toggle { display: block; }
          .sidebar-close { display: block; }
        }
      `}</style>
    </div>
  )
}
