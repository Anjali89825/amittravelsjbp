import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { Car, Lock, Mail, Loader2 } from 'lucide-react'

export default function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')

    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })

    if (signInError || !data.session) {
      setError('The email or password is incorrect. Please try again.')
    } else {
      const authorized = await onLogin(data.session)
      if (!authorized) setError('This account is not authorized to access the admin panel.')
    }

    setLoading(false)
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-logo"><Car size={28} /></div>
        <h2>Amit Travels Admin</h2>
        <p className="admin-login-sub">Sign in to your dashboard</p>

        <form onSubmit={handleSubmit} className="admin-login-form">
          <div className="login-field">
            <Mail size={18} />
            <input type="email" placeholder="Email address" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" />
          </div>
          <div className="login-field">
            <Lock size={18} />
            <input type="password" placeholder="Password" value={password} onChange={(event) => setPassword(event.target.value)} required autoComplete="current-password" />
          </div>
          {error && <p className="login-error" role="alert">{error}</p>}
          <button type="submit" className="btn btn-gold" disabled={loading}>
            {loading ? <><Loader2 size={18} className="spin" /> Signing in...</> : 'Sign In'}
          </button>
        </form>

        <a href="#/" className="login-back">← Back to website</a>
      </div>
      <style>{`
        .admin-login-page { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, var(--navy-900), var(--navy-700)); padding: 20px; }
        .admin-login-card { background: var(--white); border-radius: var(--radius-xl); padding: 40px 32px; width: 100%; max-width: 400px; text-align: center; box-shadow: var(--shadow-xl); }
        .admin-login-logo { width: 60px; height: 60px; background: var(--navy-900); color: var(--gold-500); border-radius: 16px; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; }
        .admin-login-card h2 { color: var(--navy-900); margin-bottom: 4px; }
        .admin-login-sub { color: var(--gray-500); font-size: 0.9rem; margin-bottom: 24px; }
        .admin-login-form { display: flex; flex-direction: column; gap: 12px; }
        .login-field { display: flex; align-items: center; gap: 10px; padding: 0 14px; border: 2px solid var(--gray-200); border-radius: var(--radius-md); transition: border-color 0.2s; }
        .login-field:focus-within { border-color: var(--gold-500); }
        .login-field svg { color: var(--gray-400); flex-shrink: 0; }
        .login-field input { flex: 1; padding: 14px 0; border: none; outline: none; font-size: 0.9rem; background: transparent; }
        .admin-login-form .btn { width: 100%; }
        .login-error { color: var(--red-500); font-size: 0.85rem; background: rgba(239,68,68,0.08); padding: 10px; border-radius: 8px; }
        .login-back { display: inline-block; margin-top: 18px; font-size: 0.8rem; color: var(--gray-400); }
        .login-back:hover { color: var(--navy-600); }
        .spin { animation: spin 0.8s linear infinite; }
        @keyframes spin { from { transform: rotate(0); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}
