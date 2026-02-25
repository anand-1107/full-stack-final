import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import '../styles/Login.css'

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('user')
  const [errors, setErrors] = useState({})
  const [captcha, setCaptcha] = useState({ num1: 0, num2: 0 })
  const [captchaInput, setCaptchaInput] = useState('')

  useEffect(() => {
    generateCaptcha()
  }, [])

  const generateCaptcha = () => {
    setCaptcha({
      num1: Math.floor(Math.random() * 10) + 1,
      num2: Math.floor(Math.random() * 10) + 1
    })
    setCaptchaInput('')
  }

  const validate = () => {
    const newErrors = {}
    if (!email) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid'
    if (!password) newErrors.password = 'Password is required'
    else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters'
    if (!captchaInput) newErrors.captcha = 'Captcha is required'
    else if (parseInt(captchaInput) !== captcha.num1 + captcha.num2) newErrors.captcha = 'Incorrect captcha'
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
    } else {
      setErrors(newErrors)
      if (newErrors.captcha) generateCaptcha()
    }
  }

  return (
    <div className="login">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        
        <div className="role-tabs">
          <button
            type="button"
            className={`role-tab ${role === 'user' ? 'active' : ''}`}
            onClick={() => setRole('user')}
          >
            👤 User Login
          </button>
          <button
            type="button"
            className={`role-tab ${role === 'admin' ? 'active' : ''}`}
            onClick={() => setRole('admin')}
          >
            🔐 Admin Login
          </button>
        </div>

        <div className="form-group">
          <input 
            type="email" 
            placeholder="Email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={errors.email ? 'error' : ''}
          />
          {errors.email && <span className="error-msg">{errors.email}</span>}
        </div>
        <div className="form-group">
          <input 
            type="password" 
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={errors.password ? 'error' : ''}
          />
          {errors.password && <span className="error-msg">{errors.password}</span>}
        </div>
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
        <button type="submit">Login</button>
        <p>Don't have an account? <Link to="/register">Register</Link></p>
      </form>
    </div>
  )
}

export default Login
