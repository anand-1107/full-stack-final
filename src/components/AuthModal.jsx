import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/AuthModal.css'

function AuthModal({ isOpen, onClose, initialType }) {
  const navigate = useNavigate()
  const [authType, setAuthType] = useState(initialType)
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const [role, setRole] = useState('user')
  const [errors, setErrors] = useState({})
  const [captcha, setCaptcha] = useState({ num1: 0, num2: 0 })
  const [captchaInput, setCaptchaInput] = useState('')

  useEffect(() => {
    setAuthType(initialType)
  }, [initialType])

  useEffect(() => {
    if (isOpen && authType === 'login') {
      generateCaptcha()
    }
  }, [isOpen, authType])

  const generateCaptcha = () => {
    setCaptcha({
      num1: Math.floor(Math.random() * 10) + 1,
      num2: Math.floor(Math.random() * 10) + 1
    })
    setCaptchaInput('')
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' })
    }
  }

  const validate = () => {
    const newErrors = {}
    if (authType === 'register' && !formData.name) newErrors.name = 'Name is required'
    if (!formData.email) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid'
    if (!formData.password) newErrors.password = 'Password is required'
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters'
    if (authType === 'login') {
      if (!captchaInput) newErrors.captcha = 'Captcha is required'
      else if (parseInt(captchaInput) !== captcha.num1 + captcha.num2) newErrors.captcha = 'Incorrect captcha'
    }
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length === 0) {
      if (role === 'admin') {
        navigate('/admin-dashboard')
      } else {
        navigate('/dashboard')
      }
      onClose()
    } else {
      setErrors(newErrors)
      if (newErrors.captcha) generateCaptcha()
    }
  }

  const toggleAuthType = () => {
    setAuthType(authType === 'login' ? 'register' : 'login')
    setErrors({})
    setCaptchaInput('')
    if (authType === 'register') {
      generateCaptcha()
    }
  }

  if (!isOpen) return null

  return (
    <div className="auth-modal-overlay" onClick={onClose}>
      <div className="auth-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>&times;</button>
        
        <h2>{authType === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
        <p className="modal-subtitle">
          {authType === 'login' ? 'Login to access your certifications' : 'Start tracking your certifications today'}
        </p>

        <form onSubmit={handleSubmit}>
          {authType === 'login' && (
            <div className="role-tabs">
              <button
                type="button"
                className={`role-tab ${role === 'user' ? 'active' : ''}`}
                onClick={() => setRole('user')}
              >
                👤 User
              </button>
              <button
                type="button"
                className={`role-tab ${role === 'admin' ? 'active' : ''}`}
                onClick={() => setRole('admin')}
              >
                🔐 Admin
              </button>
            </div>
          )}

          {authType === 'register' && (
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-msg">{errors.name}</span>}
            </div>
          )}

          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-msg">{errors.email}</span>}
          </div>

          <div className="form-group">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? 'error' : ''}
            />
            {errors.password && <span className="error-msg">{errors.password}</span>}
          </div>

          {authType === 'login' && (
            <div className="form-group captcha-group">
              <div className="captcha-box">
                <span className="captcha-text">{captcha.num1} + {captcha.num2} = ?</span>
                <button type="button" onClick={generateCaptcha} className="refresh-btn">🔄</button>
              </div>
              <input 
                type="text" 
                placeholder="Enter captcha answer"
                value={captchaInput}
                onChange={(e) => setCaptchaInput(e.target.value)}
                className={errors.captcha ? 'error' : ''}
              />
              {errors.captcha && <span className="error-msg">{errors.captcha}</span>}
            </div>
          )}

          <button type="submit" className="btn-submit">
            {authType === 'login' ? 'Login' : 'Register'}
          </button>
        </form>

        <p className="toggle-auth">
          {authType === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <span onClick={toggleAuthType}>
            {authType === 'login' ? 'Register' : 'Login'}
          </span>
        </p>
      </div>
    </div>
  )
}

export default AuthModal
