import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('patient')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  async function handleLogin(event) {
    event.preventDefault()

    try {
      setLoading(true)

      if (role === 'admin') {
        const response = await axios.post(
          `${import.meta.env.VITE_API_BASE_URL}/api/admin/login`,
          { email, password }
        )

        sessionStorage.setItem('token', response.data.token)
        sessionStorage.setItem('role', response.data.role)

        alert('Admin login successful!')

        navigate('/admin-dashboard', {
          state: { admin: response.data }
        })

      } else {
        const response = await axios.post(
          `${import.meta.env.VITE_API_BASE_URL}/api/auth/login`,
          { email, password }
        )

        sessionStorage.setItem('token', response.data.token)
        sessionStorage.setItem('role', response.data.role)

        alert('Login successful!')

        navigate('/patient-dashboard', {
          state: { patient: response.data.patient }
        })
      }

    } catch (error) {
      alert(
        error.response?.data ||
        'Login failed. Please check your email and password.'
      )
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
          <Link to="/register">Register</Link>
        </div>
      </nav>

      <div className="register-layout">
        <div className="register-visual">
          <img src="/images/doctor.png" alt="Healthcare Doctor" />
          <div className="register-welcome">
            <h1>Welcome Back!</h1>
            <p>
              Your health journey matters to us.
              Login to manage your appointments.
            </p>
          </div>
        </div>

        <div className="register-form-area">
          <div className="register-card">
            <p className="section-tag">ACCOUNT LOGIN</p>
            <h1>Welcome Back</h1>
            <p className="register-subtitle">
              Login to your HealthCare+ account.
            </p>

            <form onSubmit={handleLogin}>
              <label>Select Login Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option value="patient">Patient</option>
                <option value="admin">Admin</option>
              </select>

              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button type="submit" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>

            <p className="register-login-link">
              Don't have an account? <Link to="/register">Register</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login