import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  { q: 'What taxi services does Amit Travels provide in Jabalpur?', a: 'Amit Travels provides local taxi service, outstation taxi, airport transfers, railway station transfers, Jabalpur sightseeing, corporate travel, wedding transportation, Tempo Traveller rental, and Force Urbania rental in Jabalpur.' },
  { q: 'Is Amit Travels available 24 hours?', a: 'Yes, Amit Travels is open 24 hours a day, 7 days a week. You can book a taxi anytime through phone or WhatsApp.' },
  { q: 'Do you provide outstation taxi service from Jabalpur?', a: 'Yes, we provide both one-way and round-trip outstation taxi services from Jabalpur to popular destinations including Kanha, Bandhavgarh, Pachmarhi, Khajuraho, Ayodhya, Varanasi, and more.' },
  { q: 'Can I book a taxi for airport pickup?', a: 'Yes, we offer timely airport pickup and drop services. Our drivers track your flight schedule to ensure punctual service.' },
  { q: 'Do you provide railway station pickup?', a: 'Yes, we provide comfortable pickup and drop service at Jabalpur railway station. Just share your train details and we will be there on time.' },
  { q: 'Do you provide Tempo Traveller rental?', a: 'Yes, we have Tempo Travellers available in 12, 17, 20, and 26 seater options for group travel, all equipped with AC and comfortable seating.' },
  { q: 'Can I book Force Urbania in Jabalpur?', a: 'Yes, we offer Force Urbania rental in Jabalpur with 13-17 seater capacity, featuring luxury pushback seats, full AC, charging points, and entertainment system.' },
  { q: 'Do you provide one-way taxi service?', a: 'Yes, we provide one-way taxi service from Jabalpur to various destinations. You only pay for the distance travelled.' },
  { q: 'Can I book a taxi for Jabalpur sightseeing?', a: 'Yes, we offer Jabalpur sightseeing packages covering Dhuandhar Falls, Marble Rocks (Bhedaghat), Balance Rock, Kachnar Shiv Temple, Bargi Dam, and Narmada Ghat.' },
  { q: 'How can I book a taxi?', a: 'You can book a taxi by calling +91 97524 77577, sending a WhatsApp message, or filling out the booking form on our website. We will confirm your booking immediately.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="section faq-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">Questions & Answers</span>
          <h2>Frequently Asked Questions</h2>
          <p className="subtitle">Everything you need to know about our taxi services</p>
        </div>
        <div className="faq-list reveal">
          {faqs.map((f, i) => (
            <div className={`faq-item ${open === i ? 'open' : ''}`} key={i}>
              <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{f.q}</span>
                <ChevronDown size={20} className="faq-chevron" />
              </button>
              <div className="faq-a">
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqs.map(f => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a }
          }))
        })
      }} />
      <style>{`
        .faq-section { background: var(--white); }
        .faq-list { max-width: 800px; margin: 0 auto; }
        .faq-item {
          border: 1px solid var(--gray-200);
          border-radius: var(--radius-md);
          margin-bottom: 12px;
          overflow: hidden;
          transition: all 0.2s;
        }
        .faq-item.open { border-color: var(--gold-500); box-shadow: var(--shadow-sm); }
        .faq-q {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 18px 20px;
          font-weight: 600;
          font-size: 0.95rem;
          color: var(--navy-900);
          text-align: left;
          background: var(--gray-50);
          transition: background 0.2s;
        }
        .faq-item.open .faq-q { background: var(--white); }
        .faq-chevron {
          color: var(--gold-600);
          flex-shrink: 0;
          transition: transform 0.3s;
        }
        .faq-item.open .faq-chevron { transform: rotate(180deg); }
        .faq-a {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease, padding 0.3s ease;
          padding: 0 20px;
        }
        .faq-item.open .faq-a {
          max-height: 200px;
          padding: 14px 20px 18px;
        }
        .faq-a p { color: var(--gray-600); font-size: 0.9rem; line-height: 1.6; }
      `}</style>
    </section>
  )
}
