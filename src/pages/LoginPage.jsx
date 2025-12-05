import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './LoginPage.css'

function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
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
    // Handle login logic here
    console.log('Login:', formData)
    // Redirect to home after login
    navigate('/home')
  }

  return (
    <div className="login-page">
      <div className="login-shell">
        <aside className="login-brand-panel">
          <div className="brand-mark">V</div>
          <div className="brand-text">
            <h2 className="brand-title">Vedron</h2>
            <p className="brand-subtitle">
              Evaluation, alignment &amp; agentic workflows for real teams.
            </p>
          </div>

          <div className="brand-highlights">
            <div className="highlight-item">
              <span className="highlight-dot" />
              <span>Secure access to your evaluation workspace</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-dot" />
              <span>Deliverable-level insights &amp; dashboards</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-dot" />
              <span>Designed for practitioners and operators</span>
            </div>
          </div>
        </aside>

        <main className="login-container">
          <header className="login-header">
            <h1 className="login-title">Welcome back</h1>
            <p className="login-subtitle">
              Sign in to your <span className="text-accent">Vedron</span> account
            </p>
          </header>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Email address
              </label>
              <div className="form-input-wrapper">
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <div className="form-input-wrapper">
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="form-input"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="Enter your password"
                  autoComplete="current-password"
                />
              </div>
            </div>

            <button type="submit" className="login-button">
              Sign in
            </button>
          </form>

          <div className="login-footer">
            <p className="signup-link">
              Don&apos;t have an account?{' '}
              <Link to="/signup" className="signup-link-accent">
                Sign up
              </Link>
            </p>
          </div>
        </main>
      </div>
    </div>
  )
}

export default LoginPage
