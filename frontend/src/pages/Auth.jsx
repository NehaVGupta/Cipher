import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Logo } from '../components/Navbar'
import { startPrototypeSession } from '../services/auth'

export default function AuthPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const isSignup = location.pathname === '/signup'

  const handleSubmit = (event) => {
    event.preventDefault()
    startPrototypeSession()
    const from = location.state?.from
    navigate(from ? `${from.pathname}${from.search || ''}` : '/', { replace: true })
  }

  return (
    <div className="grid min-h-screen bg-ink-950 lg:grid-cols-2">
      <section className="relative hidden min-h-screen overflow-hidden border-r border-ink-600 lg:block">
        <img src="/samples/urban.png" alt="Illustrative urban sample imagery" className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-ink-950/10" />
        <div className="absolute inset-x-0 bottom-0 p-12">
          <Link to="/" aria-label="SatQuery AI home"><Logo /></Link>
          <p className="mt-16 max-w-xl font-display text-4xl leading-tight">A clearer view of our changing world.</p>
          <p className="mt-4 max-w-md text-sm leading-6 text-mist-300">Explore satellite imagery with focused analysis and evidence you can inspect.</p>
          <p className="mt-8 font-mono text-[10px] uppercase tracking-wider text-mist-500">Illustrative sample scene · prototype environment</p>
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-md">
          <div className="mb-12 flex items-center justify-between lg:hidden">
            <Link to="/" aria-label="SatQuery AI home"><Logo /></Link>
            <Link to="/" className="text-sm text-mist-400 hover:text-mist-100">Back to workspace</Link>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-signal">SatQuery AI workspace</p>
          <h1 className="mt-3 font-display text-3xl font-medium">{isSignup ? 'Create your account' : 'Welcome back'}</h1>
          <p className="mt-2 text-sm leading-6 text-mist-400">{isSignup ? 'Set up access to your geospatial workspace.' : 'Sign in to continue to your geospatial workspace.'}</p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            {isSignup && (
              <label className="block space-y-2 text-sm text-mist-300">
                <span>Full name</span>
                <input autoComplete="name" required className="w-full rounded-md border border-ink-600 bg-ink-900 px-3 py-2.5 text-mist-100 outline-none focus:border-signal focus:ring-1 focus:ring-signal" />
              </label>
            )}
            <label className="block space-y-2 text-sm text-mist-300">
              <span>Email address</span>
              <input type="email" autoComplete="email" required className="w-full rounded-md border border-ink-600 bg-ink-900 px-3 py-2.5 text-mist-100 outline-none focus:border-signal focus:ring-1 focus:ring-signal" />
            </label>
            <label className="block space-y-2 text-sm text-mist-300">
              <span>Password</span>
              <input type="password" autoComplete={isSignup ? 'new-password' : 'current-password'} minLength="8" required className="w-full rounded-md border border-ink-600 bg-ink-900 px-3 py-2.5 text-mist-100 outline-none focus:border-signal focus:ring-1 focus:ring-signal" />
            </label>
            <button type="submit" className="btn-primary w-full">{isSignup ? 'Create account' : 'Sign in'}</button>
          </form>

          <p className="mt-6 text-center text-sm text-mist-400">
            {isSignup ? 'Already have an account?' : 'New to SatQuery AI?'}{' '}
            <Link to={isSignup ? '/login' : '/signup'} className="text-signal hover:underline">{isSignup ? 'Sign in' : 'Create an account'}</Link>
          </p>
          <p className="mt-8 border-t border-ink-600 pt-5 text-xs leading-5 text-mist-500">Prototype access only. A valid form creates a browser-tab session; identity is not verified and backend APIs are not protected.</p>
        </div>
      </section>
    </div>
  )
}