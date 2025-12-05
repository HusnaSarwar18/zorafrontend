import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './BookDemoPage.css'

function BookDemoPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    jobTitle: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    alert('Thank you for your interest! We will contact you soon.')
  }

  return (
    <div className="book-demo-page">
      <Navbar />

      <header className="book-demo-header">
        <div className="header-content">
          {/* Small badge */}
          <div className="header-badge">
            <span />
            Live product walkthrough • 30–45 mins
          </div>

          {/* Main headline with gradient highlight */}
          <h1 className="hero-headline">
            Shape Tomorrow&apos;s <span>AI Infrastructure</span> with Us.
          </h1>

          <p className="header-subtitle">
            Book a live demo to see how Vedron orchestrates compute, data, and observability
            to power your AI workloads—securely, reliably, and at scale.
          </p>

          {/* Micro trust / meta row */}
          <div className="header-meta">
            <div className="header-meta-item">
              <i>⚡</i>
              <span>Go from idea to deployed AI in days, not months</span>
            </div>
            <div className="header-meta-item">
              <i>🛡️</i>
              <span>Enterprise-grade security &amp; compliance ready</span>
            </div>
            <div className="header-meta-item">
              <i>📊</i>
              <span>Unified view for infra, models &amp; performance</span>
            </div>
          </div>
        </div>
      </header>

      <section className="contact-section">
        <div className="content-wrapper">
          <div className="contact-form-container">
            {/* Left: Form */}
            <form className="contact-form" onSubmit={handleSubmit}>
              <div>
                <h2 className="form-title">Book your Vedron demo</h2>
                <p className="form-subtitle">
                  Tell us a bit about your team and current AI stack so we can tailor
                  the walkthrough to your use case.
                </p>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="John"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">Last Name</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Work Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  required
                />
                <small>We&apos;ll never share your email with third parties.</small>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="company">Company</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Acme Inc."
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="jobTitle">Role / Job Title</label>
                  <input
                    type="text"
                    id="jobTitle"
                    name="jobTitle"
                    value={formData.jobTitle}
                    onChange={handleChange}
                    placeholder="Head of AI / CTO / ML Engineer"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">What would you like to explore?</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Tell us about your AI use cases, current infrastructure, and any specific challenges you’re facing..."
                />
              </div>

              <button type="submit" className="submit-button">
                Book My Demo
                <span>↗</span>
              </button>
            </form>

            {/* Right: Contact / Side Card */}
            <aside className="contact-info">
              <h3>Talk to our team</h3>
              <p>
                Prefer email or have a quick question before booking a session?
                Reach out directly and we&apos;ll respond within a business day.
              </p>

              <div className="contact-info-item">
                <div className="contact-info-item-icon">📩</div>
                <div>
                  <strong>Email</strong>
                  <p>labs@vedron.ai</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-item-icon">⏱️</div>
                <div>
                  <strong>Response time</strong>
                  <p>Typically under 24 hours on business days.</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-item-icon">🌍</div>
                <div>
                  <strong>Global coverage</strong>
                  <p>Support teams across multiple time zones.</p>
                </div>
              </div>

              <div className="contact-info-highlight">
                Demos are free, no commitments. We&apos;ll only recommend Vedron if
                it&apos;s a clear fit for your AI roadmap.
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default BookDemoPage
