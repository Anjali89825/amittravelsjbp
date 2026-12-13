import { useEffect, useState } from 'react'
import { ArrowRight, BriefcaseBusiness, MapPin, WalletCards } from 'lucide-react'
import { supabase } from '../lib/supabase'

export default function Jobs() {
  const [jobs, setJobs] = useState([])

  useEffect(() => {
    supabase.from('jobs').select('*').eq('published', true).order('created_at', { ascending: false }).then(({ data }) => {
      if (data) setJobs(data)
    })
  }, [])

  return (
    <section id="jobs" className="section jobs-section">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">Join Our Team</span>
          <h2>Current Job Openings</h2>
          <p className="subtitle">Build your career with the Amit Travels team.</p>
        </div>
        {jobs.length > 0 ? (
          <div className="jobs-public-list">
            {jobs.map((job, index) => (
              <article className="job-public-card reveal" key={job.id} style={{ transitionDelay: `${index * 80}ms` }}>
                <div className="job-public-icon"><BriefcaseBusiness size={24} /></div>
                <div className="job-public-content">
                  <h3>{job.title}</h3>
                  <p className="job-company">{job.company_name}</p>
                  <div className="job-meta"><span><MapPin size={15} /> {job.location}</span><span><BriefcaseBusiness size={15} /> {job.job_type}</span>{job.salary && <span><WalletCards size={15} /> {job.salary}</span>}</div>
                  <p className="job-description">{job.description}</p>
                  {job.requirements && <div className="job-requirements"><strong>Requirements</strong><p>{job.requirements}</p></div>}
                </div>
                {job.application_link && <a className="btn btn-navy btn-sm job-apply" href={job.application_link} target="_blank" rel="noreferrer">Apply Now <ArrowRight size={16} /></a>}
              </article>
            ))}
          </div>
        ) : (
          <div className="jobs-empty reveal"><BriefcaseBusiness size={28} /><p>There are no open positions at the moment.</p><span>Check back soon for new opportunities.</span></div>
        )}
      </div>
      <style>{`
        .jobs-section { background: var(--gray-50); }
        .jobs-public-list { display: flex; flex-direction: column; gap: 18px; max-width: 920px; margin: 0 auto; }
        .job-public-card { display: flex; gap: 20px; align-items: flex-start; padding: 24px; background: var(--white); border-radius: var(--radius-lg); box-shadow: var(--shadow-md); border-left: 4px solid var(--gold-500); }
        .job-public-icon { width: 52px; height: 52px; border-radius: 14px; display: flex; align-items: center; justify-content: center; background: var(--navy-900); color: var(--gold-500); flex-shrink: 0; }
        .job-public-content { flex: 1; min-width: 0; }
        .job-public-content h3 { color: var(--navy-900); margin-bottom: 2px; }
        .job-company { color: var(--gold-600); font-weight: 600; font-size: 0.9rem; }
        .job-meta { display: flex; flex-wrap: wrap; gap: 14px; margin: 12px 0; color: var(--gray-500); font-size: 0.8rem; }
        .job-meta span { display: inline-flex; align-items: center; gap: 5px; }
        .job-meta svg { color: var(--navy-500); }
        .job-description, .job-requirements p { color: var(--gray-600); font-size: 0.9rem; white-space: pre-line; line-height: 1.6; }
        .job-requirements { margin-top: 12px; }
        .job-requirements strong { color: var(--navy-900); font-size: 0.85rem; }
        .job-apply { flex-shrink: 0; }
        .jobs-empty { max-width: 680px; margin: 0 auto; padding: 42px 20px; text-align: center; border-radius: var(--radius-lg); background: var(--white); color: var(--gray-500); box-shadow: var(--shadow-sm); }
        .jobs-empty svg { color: var(--gold-600); margin-bottom: 12px; }
        .jobs-empty p { color: var(--gray-700); font-weight: 600; }
        .jobs-empty span { font-size: 0.85rem; }
        @media (max-width: 650px) { .job-public-card { flex-wrap: wrap; padding: 20px; } .job-apply { width: 100%; } }
      `}</style>
    </section>
  )
}
