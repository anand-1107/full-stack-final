import '../styles/HeroSection.css'

function HeroSection({ onGetStarted }) {

  return (
    <section className="hero-section">
      <div className="animated-bg"></div>
      <div className="floating-element floating-1"></div>
      <div className="floating-element floating-2"></div>
      <div className="floating-element floating-3"></div>
      
      <div className="hero-content">
        <div className="badge fade-in-up">
          <span className="badge-icon">✨</span>
          <span>Trusted by 10,000+ Professionals</span>
        </div>
        <h1 className="fade-in-up delay-1">Track and Manage Your Professional Certifications</h1>
        <p className="fade-in-up delay-2">Stay organized and never miss a certification renewal. Keep your career credentials up-to-date with our intelligent tracking platform.</p>
        <div className="hero-buttons fade-in-up delay-3">
          <button className="btn-get-started" onClick={onGetStarted}>
            Get Started Free
          </button>
          <button className="btn-learn-more">
            <span>🎥</span> Watch Demo
          </button>
        </div>
        <div className="hero-features fade-in-up delay-4">
          <div className="hero-feature-item">
            <span>✅</span> No credit card required
          </div>
          <div className="hero-feature-item">
            <span>✅</span> Free forever plan
          </div>
          <div className="hero-feature-item">
            <span>✅</span> Cancel anytime
          </div>
        </div>
      </div>
      <div className="hero-image">
        <div className="hero-illustration">
          <span className="illustration-icon">📜</span>
          <div className="floating-badge badge-1">🎯</div>
          <div className="floating-badge badge-2">📈</div>
          <div className="floating-badge badge-3">🔔</div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
