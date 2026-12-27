import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function Register() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleRegister(event) {
    event.preventDefault()

// Email validation
if (email.trim() !== email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  alert('Please enter a valid email address.')
  return
}

// Name validation
if (name.trim().length < 2) {
  alert('Please enter a valid name.')
  return
}

// Phone validation
if (!/^[0-9]{10}$/.test(phone)) {
  alert('Phone number must contain exactly 10 digits.')
  return
}

// Password validation
if (password.length < 8) {
  alert('Password must be at least 8 characters long.')
  return
}

if (!/[A-Z]/.test(password)) {
  alert('Password must contain at least one uppercase letter.')
  return
}

if (!/[a-z]/.test(password)) {
  alert('Password must contain at least one lowercase letter.')
  return
}

if (!/[0-9]/.test(password)) {
  alert('Password must contain at least one number.')
  return
}

// Confirm password
if (password !== confirmPassword) {
  alert('Passwords do not match!')
  return
}

    try {
      setLoading(true)

      const response = await axios.post(
       `${import.meta.env.VITE_API_BASE_URL}/api/patients/register`,
        {
          name: name,
          email: email,
          phone: phone,
          password: password
        }
      )

      alert('Registration successful! Please login.')

      setName('')
      setEmail('')
      setPhone('')
      setPassword('')
      setConfirmPassword('')

      navigate('/login')

    } catch (error) {
      if (error.response?.status === 409) {
        alert('This email is already registered. Please use another email.')
      } else {
        alert(
          error.response?.data ||
          'Registration failed. Please check if the backend is running.'
        )
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="register-page">

      <nav className="navbar">
        <h2 className="logo">HealthCare<span>+</span></h2>

        <div className="auth-links">
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      <div className="register-layout">

        <div className="register-visual">
          <img
            src="/images/doctor.png"
            alt="Healthcare Doctor"
          />

          <div className="register-welcome">
            <h1>Your Health, Our Priority</h1>
            <p>
              Join HealthCare+ and take a step towards
              better and healthier living.
            </p>
          </div>
        </div>

        <div className="register-form-area">

          <div className="register-card">

            <p className="section-tag">PATIENT REGISTRATION</p>

            <h1>Create Account</h1>

            <p className="register-subtitle">
              Fill in your details to get started.
            </p>

            <form onSubmit={handleRegister}>

              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                maxLength="10"
                required
              />

              <label>Password</label>
              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength="8"
                required
              /> 

              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                minLength="8"
                required
              />

              <button type="submit" disabled={loading}>
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>

            </form>

            <p className="register-login-link">
              Already have an account? <Link to="/login">Login</Link>
            </p>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Register
