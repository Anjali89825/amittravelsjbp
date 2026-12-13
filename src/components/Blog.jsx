import { useEffect, useState } from 'react'
import { ArrowRight, Calendar } from 'lucide-react'
import { supabase } from '../lib/supabase'

export default function Blog({ limit = 3 }) {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    const query = supabase.from('blog_posts').select('*').eq('published', true).order('created_at', { ascending: false })
    ;(limit > 0 ? query.limit(limit) : query).then(({ data }) => {
      if (data) setPosts(data)
    })
  }, [limit])

  return (
    <section id="blog" className="section blog-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">Travel Tips & News</span>
          <h2>From Our Blog</h2>
          <p className="subtitle">Travel tips, destination guides, and updates from Amit Travels</p>
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-3">
            {posts.map((p, i) => (
              <article className="blog-card reveal" key={p.id} style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="blog-image">
                  {p.featured_image && <img src={p.featured_image} alt={p.title} />}
                </div>
                <div className="blog-body">
                  {p.category && <span className="blog-cat">{p.category}</span>}
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <div className="blog-meta">
                    <Calendar size={13} />
                    <span>{new Date(p.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="blog-empty reveal">
            <p>Blog articles coming soon! Check back for travel tips and destination guides.</p>
            <p className="blog-empty-sub">In the meantime, contact us for any travel queries.</p>
          </div>
        )}
      </div>
      <style>{`
        .blog-section { background: var(--white); }
        .blog-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-md);
          transition: all var(--transition);
          display: flex;
          flex-direction: column;
        }
        .blog-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-xl); }
        .blog-image { height: 180px; overflow: hidden; }
        .blog-image img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
        .blog-card:hover .blog-image img { transform: scale(1.08); }
        .blog-body { padding: 20px; }
        .blog-cat {
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--gold-600);
        }
        .blog-body h3 { margin: 8px 0; font-size: 1.15rem; }
        .blog-body p { font-size: 0.875rem; color: var(--gray-600); margin-bottom: 12px; }
        .blog-meta { display: flex; align-items: center; gap: 6px; color: var(--gray-400); font-size: 0.75rem; }
        .blog-empty {
          text-align: center;
          padding: 40px 20px;
          background: var(--gray-50);
          border-radius: var(--radius-lg);
        }
        .blog-empty p { color: var(--gray-600); }
        .blog-empty-sub { font-size: 0.85rem; color: var(--gray-400); margin-top: 8px; }
      `}</style>
    </section>
  )
}
