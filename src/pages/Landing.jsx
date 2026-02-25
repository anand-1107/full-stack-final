import { useState, useEffect } from 'react'
import LandingNavbar from '../components/LandingNavbar'
import HeroSection from '../components/HeroSection'
import FeatureCard from '../components/FeatureCard'
import AuthModal from '../components/AuthModal'
import Footer from '../components/Footer'
import '../styles/Landing.css'

function Landing() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalType, setModalType] = useState('login')

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, observerOptions)

    // Observe all elements with scroll-reveal class
    const revealElements = document.querySelectorAll('.scroll-reveal')
    revealElements.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const openModal = (type) => {
    setModalType(type)
    setIsModalOpen(true)
  }

  const features = [
    {
      icon: '📋',
      title: 'Track Certification Details',
      description: 'Keep all your professional certifications organized in one secure place with detailed information.'
    },
    {
      icon: '⏰',
      title: 'Monitor Expiry Dates',
      description: 'Never miss a renewal deadline with our intelligent expiry date tracking system.'
    },
    {
      icon: '🔔',
      title: 'Get Renewal Reminders',
      description: 'Receive timely notifications before your certifications expire to stay ahead.'
    },
    {
      icon: '🔒',
      title: 'Store Certificates Securely',
      description: 'Upload and store your certificate documents safely with encrypted cloud storage.'
    },
    {
      icon: '📊',
      title: 'Analytics & Reports',
      description: 'Get detailed insights and reports on your certification portfolio and renewal trends.'
    },
    {
      icon: '🌐',
      title: 'Multi-Platform Access',
      description: 'Access your certifications anytime, anywhere from any device with cloud synchronization.'
    }
  ]

  const stats = [
    { number: '10K+', label: 'Active Users' },
    { number: '50K+', label: 'Certifications Tracked' },
    { number: '99.9%', label: 'Uptime' },
    { number: '24/7', label: 'Support' }
  ]

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'IT Manager',
      text: 'This platform has made managing my team\'s certifications so much easier. No more missed renewals!',
      avatar: '👩‍💼'
    },
    {
      name: 'Michael Chen',
      role: 'Software Engineer',
      text: 'Simple, intuitive, and reliable. Exactly what I needed to keep track of my professional certifications.',
      avatar: '👨‍💻'
    },
    {
      name: 'Emily Davis',
      role: 'HR Director',
      text: 'The analytics and reporting features are outstanding. Highly recommend for any organization.',
      avatar: '👩‍💼'
    }
  ]

  return (
    <div className="landing">
      <LandingNavbar onLogin={() => openModal('login')} onRegister={() => openModal('register')} />
      <HeroSection onGetStarted={() => openModal('register')} />
      
      <section className="stats-section">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card scroll-reveal fade-in" style={{ '--delay': `${index * 0.1}s` }}>
              <h3>{stat.number}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="features-section">
        <div className="features-container">
          <h2 className="scroll-reveal fade-in">Why Choose Our Platform?</h2>
          <p className="features-subtitle scroll-reveal fade-in">Everything you need to manage your professional certifications</p>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="scroll-reveal slide-up" style={{ '--delay': `${index * 0.15}s` }}>
                <FeatureCard {...feature} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="testimonials-container">
          <h2 className="scroll-reveal fade-in">What Our Users Say</h2>
          <p className="testimonials-subtitle scroll-reveal fade-in">Join thousands of satisfied professionals</p>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card scroll-reveal slide-up" style={{ '--delay': `${index * 0.2}s` }}>
                <div className="testimonial-avatar">{testimonial.avatar}</div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <h4>{testimonial.name}</h4>
                <p className="testimonial-role">{testimonial.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-container scroll-reveal fade-in">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of professionals managing their certifications efficiently</p>
          <button className="btn-cta" onClick={() => openModal('register')}>Start Free Today</button>
        </div>
      </section>

      <Footer />

      <AuthModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        initialType={modalType}
      />
    </div>
  )
}

export default Landing
