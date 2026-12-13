import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { Users, TrendingUp, CheckCircle, XCircle, Phone, Car, MapPin, Star } from 'lucide-react'

const statusColors = {
  new: 'var(--blue-500)',
  contacted: 'var(--amber-500)',
  quoted: 'var(--gold-600)',
  confirmed: 'var(--green-500)',
  completed: 'var(--navy-600)',
  cancelled: 'var(--red-500)',
}

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, new: 0, contacted: 0, quoted: 0, confirmed: 0, completed: 0, cancelled: 0 })
  const [sourceStats, setSourceStats] = useState({})
  const [recent, setRecent] = useState([])
  const [counts, setCounts] = useState({ fleet: 0, destinations: 0, packages: 0, reviews: 0, blog: 0, jobs: 0 })

  useEffect(() => {
    supabase.from('leads').select('status, source, created_at, name, phone, destination').order('created_at', { ascending: false }).limit(10).then(({ data }) => {
      if (data) {
        const s = { total: data.length, new: 0, contacted: 0, quoted: 0, confirmed: 0, completed: 0, cancelled: 0 }
        const src = {}
        data.forEach((l) => {
          if (s[l.status] !== undefined) s[l.status]++
          src[l.source] = (src[l.source] || 0) + 1
        })
        s.total = data.length
        setStats(s)
        setSourceStats(src)
        setRecent(data)
      }
    })
    supabase.from('fleet').select('id', { count: 'exact', head: true }).then(({ count }) => setCounts((c) => ({ ...c, fleet: count || 0 })))
    supabase.from('destinations').select('id', { count: 'exact', head: true }).then(({ count }) => setCounts((c) => ({ ...c, destinations: count || 0 })))
    supabase.from('packages').select('id', { count: 'exact', head: true }).then(({ count }) => setCounts((c) => ({ ...c, packages: count || 0 })))
    supabase.from('reviews').select('id', { count: 'exact', head: true }).then(({ count }) => setCounts((c) => ({ ...c, reviews: count || 0 })))
    supabase.from('blog_posts').select('id', { count: 'exact', head: true }).then(({ count }) => setCounts((c) => ({ ...c, blog: count || 0 })))
    supabase.from('jobs').select('id', { count: 'exact', head: true }).then(({ count }) => setCounts((c) => ({ ...c, jobs: count || 0 })))
  }, [])

  const cards = [
    { label: 'Total Leads', value: stats.total, icon: Users, color: 'var(--navy-800)' },
    { label: 'New Leads', value: stats.new, icon: TrendingUp, color: 'var(--blue-500)' },
    { label: 'Contacted', value: stats.contacted, icon: Phone, color: 'var(--amber-500)' },
    { label: 'Quoted', value: stats.quoted, icon: TrendingUp, color: 'var(--gold-600)' },
    { label: 'Confirmed', value: stats.confirmed, icon: CheckCircle, color: 'var(--green-500)' },
    { label: 'Completed', value: stats.completed, icon: CheckCircle, color: 'var(--navy-600)' },
    { label: 'Cancelled', value: stats.cancelled, icon: XCircle, color: 'var(--red-500)' },
  ]

  const sourceLabels = {
    website: 'Website', google: 'Google', organic: 'Organic Search',
    whatsapp: 'WhatsApp', social: 'Social Media', direct: 'Direct', chatbot: 'Chatbot',
  }

  return (
    <div className="dashboard-page">
      <div className="stat-cards">
        {cards.map((c) => (
          <div className="stat-card" key={c.label}>
            <div className="stat-card-icon" style={{ background: c.color }}>
              <c.icon size={20} />
            </div>
            <div>
              <div className="stat-card-value">{c.value}</div>
              <div className="stat-card-label">{c.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-row">
        <div className="dashboard-card">
          <h3>Lead Sources</h3>
          <div className="source-bars">
            {Object.entries(sourceStats).map(([src, count]) => (
              <div className="source-bar" key={src}>
                <span className="source-label">{sourceLabels[src] || src}</span>
                <div className="source-track">
                  <div className="source-fill" style={{ width: `${stats.total ? (count / stats.total) * 100 : 0}%` }} />
                </div>
                <span className="source-count">{count}</span>
              </div>
            ))}
            {Object.keys(sourceStats).length === 0 && <p className="empty-text">No leads yet.</p>}
          </div>
        </div>

        <div className="dashboard-card">
          <h3>Content Overview</h3>
          <div className="content-stats">
            <div className="content-stat"><Car size={18} /> <span>Fleet Vehicles</span> <b>{counts.fleet}</b></div>
            <div className="content-stat"><MapPin size={18} /> <span>Destinations</span> <b>{counts.destinations}</b></div>
            <div className="content-stat"><MapPin size={18} /> <span>Packages</span> <b>{counts.packages}</b></div>
            <div className="content-stat"><Star size={18} /> <span>Reviews</span> <b>{counts.reviews}</b></div>
            <div className="content-stat"><Users size={18} /> <span>Blog Posts</span> <b>{counts.blog}</b></div>
            <div className="content-stat"><Users size={18} /> <span>Job Listings</span> <b>{counts.jobs}</b></div>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <h3>Recent Leads</h3>
        {recent.length > 0 ? (
          <div className="recent-table">
            <table>
              <thead>
                <tr><th>Name</th><th>Phone</th><th>Destination</th><th>Source</th><th>Status</th><th>Date</th></tr>
              </thead>
              <tbody>
                {recent.map((l) => (
                  <tr key={l.id}>
                    <td>{l.name}</td>
                    <td>{l.phone}</td>
                    <td>{l.destination || '-'}</td>
                    <td>{sourceLabels[l.source] || l.source}</td>
                    <td><span className="status-badge" style={{ background: statusColors[l.status] || 'var(--gray-400)' }}>{l.status}</span></td>
                    <td>{new Date(l.created_at).toLocaleDateString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p className="empty-text">No leads yet. Booking submissions will appear here.</p>}
      </div>

      <style>{`
        .stat-cards {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 16px;
          margin-bottom: 24px;
        }
        .stat-card {
          background: var(--white);
          border-radius: var(--radius-md);
          padding: 18px;
          display: flex;
          align-items: center;
          gap: 14px;
          box-shadow: var(--shadow-sm);
        }
        .stat-card-icon {
          width: 44px; height: 44px;
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          color: var(--white);
          flex-shrink: 0;
        }
        .stat-card-value {
          font-size: 1.5rem;
          font-weight: 800;
          font-family: var(--font-heading);
          color: var(--navy-900);
          line-height: 1;
        }
        .stat-card-label {
          font-size: 0.8rem;
          color: var(--gray-500);
          margin-top: 4px;
        }
        .dashboard-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 24px;
        }
        .dashboard-card {
          background: var(--white);
          border-radius: var(--radius-md);
          padding: 20px;
          box-shadow: var(--shadow-sm);
          margin-bottom: 20px;
        }
        .dashboard-card h3 {
          margin-bottom: 16px;
          color: var(--navy-900);
        }
        .source-bars { display: flex; flex-direction: column; gap: 10px; }
        .source-bar { display: flex; align-items: center; gap: 10px; }
        .source-label { font-size: 0.85rem; color: var(--gray-600); width: 110px; flex-shrink: 0; }
        .source-track { flex: 1; height: 8px; background: var(--gray-100); border-radius: 4px; overflow: hidden; }
        .source-fill { height: 100%; background: var(--gold-500); border-radius: 4px; transition: width 0.3s; }
        .source-count { font-size: 0.85rem; font-weight: 700; color: var(--navy-900); width: 30px; text-align: right; }
        .content-stats { display: flex; flex-direction: column; gap: 12px; }
        .content-stat { display: flex; align-items: center; gap: 10px; font-size: 0.9rem; color: var(--gray-600); }
        .content-stat svg { color: var(--gold-600); }
        .content-stat b { margin-left: auto; color: var(--navy-900); font-size: 1.1rem; }
        .recent-table { overflow-x: auto; }
        .recent-table table { width: 100%; border-collapse: collapse; }
        .recent-table th {
          text-align: left;
          padding: 10px 12px;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: var(--gray-400);
          border-bottom: 1px solid var(--gray-200);
        }
        .recent-table td {
          padding: 10px 12px;
          font-size: 0.85rem;
          color: var(--gray-700);
          border-bottom: 1px solid var(--gray-100);
        }
        .status-badge {
          display: inline-block;
          padding: 3px 10px;
          border-radius: 12px;
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--white);
          text-transform: capitalize;
        }
        .empty-text { color: var(--gray-400); font-size: 0.9rem; padding: 20px 0; text-align: center; }
        @media (max-width: 800px) {
          .dashboard-row { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}
