import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './SignupPage.css'

function SignupPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match')
      return
    }

    // Handle signup logic here
    console.log('Signup:', formData)
    // Redirect to home after signup
    navigate('/home')
  }

  return (
    <div className="signup-page">
      <div className="signup-shell">
        {/* Left hero / brand panel */}
        <aside className="signup-hero-panel">
          <div className="signup-hero-header">
            <div className="signup-badge">Vedron</div>
            <p className="signup-hero-tagline">Evaluation, alignment &amp; agentic workflows.</p>
          </div>

          <h2 className="signup-hero-title">
            Join a workspace built for thoughtful, decision-ready AI.
          </h2>

          <p className="signup-hero-text">
            Create an account to access evaluation tools, curated workflows, and deliverable-level
            intelligence designed for real teams and real decisions.
          </p>

          <ul className="signup-hero-list">
            <li>Structured, rubric-based evaluations</li>
            <li>Safe, auditable workspaces for your team</li>
            <li>Fast setup with no credit card required</li>
          </ul>

          <div className="signup-hero-meta">
            <p>Designed for finance, law, science, engineering &amp; education teams.</p>
          </div>
        </aside>

        {/* Right form panel */}
        <main className="signup-container">
          <header className="signup-header">
            <h1 className="signup-title">Get started</h1>
            <p className="signup-subtitle">
              Create your <span className="text-accent">Vedron</span> account in a few steps.
            </p>
            <p className="signup-step-hint">Step 1 of 2 — basic details</p>
          </header>

          <form className="signup-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  placeholder="John"
                  autoComplete="given-name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="lastName">Last name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  placeholder="Doe"
                  autoComplete="family-name"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Work email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="you@company.com"
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Create a password"
                autoComplete="new-password"
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                placeholder="Repeat your password"
                autoComplete="new-password"
              />
            </div>

            <button type="submit" className="signup-button">
              Create account
            </button>

            <p className="signup-disclaimer">
              By creating an account, you agree to Vedron&apos;s{' '}
              <button type="button" className="link-inline">
                Terms
              </button>{' '}
              and{' '}
              <button type="button" className="link-inline">
                Privacy Policy
              </button>
              .
            </p>
          </form>

          <footer className="signup-footer">
            <p className="login-link">
              Already have an account?{' '}
              <Link to="/login" className="login-link-accent">
                Sign in
              </Link>
            </p>
          </footer>
        </main>
      </div>
    </div>
  )
}

export default SignupPage
