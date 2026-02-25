import { useEffect } from 'react'
import '../styles/Footer.css'

function Footer() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, observerOptions)

    const footerSections = document.querySelectorAll('.footer-section')
    footerSections.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section scroll-reveal slide-right">
          <h3>🎓 Certification Tracker</h3>
          <p>Your trusted platform for managing professional certifications. Keep track of your credentials, monitor expiry dates, and never miss a renewal deadline.</p>
        </div>

        <div className="footer-section scroll-reveal slide-up">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#features">Features</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>

        <div className="footer-section scroll-reveal slide-up">
          <h4>Contact Us</h4>
          <ul className="contact-list">
            <li>📧 certtracker@gmail.com</li>
            <li>📞 +91 98765 43210</li>
            <li>📍 Hyderabad, Telangana, India</li>
          </ul>
        </div>

        <div className="footer-section scroll-reveal slide-left">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="#" className="social-icon">🔵</a>
            <a href="#" className="social-icon">🐦</a>
            <a href="#" className="social-icon">💼</a>
            <a href="#" className="social-icon">📷</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Certification Tracker. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
