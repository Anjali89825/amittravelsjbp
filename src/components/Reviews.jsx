import { useEffect, useState, useRef, useCallback } from 'react'
import { Star, ExternalLink, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { supabase } from '../lib/supabase'

const GOOGLE_REVIEW_URL = 'https://share.google/XAGMmoGJPoQDOkIWf'

export default function Reviews() {
  const [reviews, setReviews] = useState([])
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    supabase.from('reviews').select('*').order('sort_order').then(({ data }) => {
      if (data) setReviews(data)
    })
  }, [])

  const total = reviews.length

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % Math.max(total, 1))
  }, [total])

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + Math.max(total, 1)) % Math.max(total, 1))
  }, [total])

  useEffect(() => {
    if (isPaused || total <= 1) return
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total)
    }, 4000)
    return () => clearInterval(timerRef.current)
  }, [isPaused, total])

  // Responsive: how many cards to show
  const [perView, setPerView] = useState(3)
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth
      setPerView(w < 700 ? 1 : w < 1000 ? 2 : 3)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  if (!reviews.length) return null

  // Build the circular track of review cards
  const cards = [...reviews, ...reviews] // duplicate for seamless loop
  const trackWidth = `${(cards.length / perView) * 100}%`
  const slideWidth = `${100 / cards.length}%`

  return (
    <section className="section reviews-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">Testimonials</span>
          <h2>Customer Reviews</h2>
          <div className="reviews-rating">
            <div className="reviews-stars">
              {[...Array(5)].map((_, i) => <Star key={i} size={22} className="filled" />)}
            </div>
            <span className="reviews-score">5.0 Google Rating</span>
            <span className="reviews-count">222+ Google Reviews</span>
          </div>
        </div>

        <div
          className="reviews-slider reveal"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <button className="slider-arrow slider-arrow-left" onClick={prev} aria-label="Previous review">
            <ChevronLeft size={24} />
          </button>

          <div className="slider-viewport">
            <div
              className="slider-track"
              style={{
                width: trackWidth,
                transform: `translateX(-${current * (100 / cards.length) * perView}%)`,
              }}
            >
              {cards.map((r, i) => (
                <div className="slider-slide" key={i} style={{ width: slideWidth }}>
                  <div className="review-card">
                    <div className="review-quote-icon"><Quote size={28} /></div>
                    <div className="review-stars">
                      {[...Array(r.rating)].map((_, j) => <Star key={j} size={16} className="filled" />)}
                    </div>
                    <p className="review-text">"{r.content}"</p>
                    <div className="review-author">
                      <div className="review-avatar">{r.author_name.charAt(0)}</div>
                      <div>
                        <div className="review-name">{r.author_name}</div>
                        <div className="review-source">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                          </svg>
                          {' '}Google Review
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="slider-arrow slider-arrow-right" onClick={next} aria-label="Next review">
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="slider-dots">
          {reviews.map((_, i) => (
            <button
              key={i}
              className={`slider-dot ${current % total === i ? 'active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>

        <div className="reviews-cta reveal">
          <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener" className="btn btn-outline">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            View All Google Reviews <ExternalLink size={16} />
          </a>
        </div>
      </div>

      <style>{`
        .reviews-section { background: var(--gray-50); }
        .reviews-rating {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          margin-top: 12px;
        }
        .reviews-stars { display: flex; gap: 4px; }
        .reviews-stars .filled { color: var(--gold-500); fill: var(--gold-500); }
        .reviews-score { font-weight: 700; color: var(--navy-900); font-size: 1.1rem; }
        .reviews-count { color: var(--gray-500); font-size: 0.9rem; }

        .reviews-slider {
          position: relative;
          display: flex;
          align-items: center;
          gap: 0;
          margin-bottom: 24px;
        }
        .slider-viewport {
          overflow: hidden;
          flex: 1;
          border-radius: var(--radius-lg);
        }
        .slider-track {
          display: flex;
          transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .slider-slide {
          flex-shrink: 0;
          padding: 8px;
          box-sizing: border-box;
        }

        .review-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 32px 28px;
          box-shadow: var(--shadow-md);
          transition: all var(--transition);
          display: flex;
          flex-direction: column;
          gap: 14px;
          height: 100%;
          position: relative;
          overflow: hidden;
        }
        .review-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 4px;
          background: linear-gradient(90deg, var(--gold-500), var(--gold-400));
        }
        .review-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }
        .review-quote-icon {
          color: var(--gray-200);
          position: absolute;
          top: 20px; right: 20px;
        }
        .review-stars { display: flex; gap: 2px; }
        .review-stars .filled { color: var(--gold-500); fill: var(--gold-500); }
        .review-text {
          font-size: 0.95rem;
          color: var(--gray-700);
          font-style: italic;
          line-height: 1.6;
          flex: 1;
        }
        .review-author { display: flex; align-items: center; gap: 12px; }
        .review-avatar {
          width: 44px; height: 44px;
          background: var(--navy-800);
          color: var(--gold-500);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-weight: 700;
          font-size: 1.1rem;
          font-family: var(--font-heading);
          flex-shrink: 0;
        }
        .review-name { font-weight: 700; color: var(--navy-900); font-size: 0.9rem; }
        .review-source { color: var(--gray-400); font-size: 0.75rem; display: flex; align-items: center; gap: 4px; }

        .slider-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          width: 44px; height: 44px;
          border-radius: 50%;
          background: var(--white);
          color: var(--navy-800);
          display: flex; align-items: center; justify-content: center;
          box-shadow: var(--shadow-md);
          cursor: pointer;
          border: none;
          transition: all 0.2s;
          flex-shrink: 0;
        }
        .slider-arrow:hover {
          background: var(--navy-800);
          color: var(--gold-500);
          transform: translateY(-50%) scale(1.1);
        }
        .slider-arrow-left { left: -10px; }
        .slider-arrow-right { right: -10px; }
        @media (max-width: 700px) {
          .slider-arrow { width: 38px; height: 38px; }
          .slider-arrow-left { left: 0; }
          .slider-arrow-right { right: 0; }
          .review-card { padding: 24px 20px; }
        }

        .slider-dots {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin-bottom: 30px;
        }
        .slider-dot {
          width: 10px; height: 10px;
          border-radius: 50%;
          background: var(--gray-300);
          border: none;
          cursor: pointer;
          transition: all 0.2s;
          padding: 0;
        }
        .slider-dot:hover { background: var(--gray-400); }
        .slider-dot.active {
          background: var(--gold-500);
          width: 28px;
          border-radius: 5px;
        }

        .reviews-cta { text-align: center; }
        .reviews-cta .btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .reviews-cta svg { color: var(--navy-600); }
      `}</style>
    </section>
  )
}
