
import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import './Login.css'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()

  const redirectPath = location.state?.from || '/'

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      const response = await fetch(
        'http://localhost:8080/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || data.error || 'Invalid email or password'
        )
      }

      if (!data.token) {
        throw new Error('Login response does not contain a token.')
      }

      localStorage.setItem('token', data.token)

      localStorage.setItem(
        'user',
        JSON.stringify({
          id: data.id,
          name: data.name,
          email: data.email,
          role: data.role,
        })
      )

      navigate(redirectPath)

    } catch (err) {
      setError(err.message || 'Unable to connect to server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page">
      <div className="login-container">

        <div className="login-heading">
          <p>WELCOME BACK</p>
          <h1>Login</h1>
          <span>
            Login to continue your bakery shopping.
          </span>
        </div>

        <form onSubmit={handleSubmit} className="login-form">

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          {error && (
            <p className="form-error">{error}</p>
          )}

          <button
            type="submit"
            className="login-btn"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

        </form>

        <p className="register-redirect">
          Don't have an account?
          <Link to="/register"> Register</Link>
        </p>

        <Link to="/" className="login-back-home">
          ← Back to Home
        </Link>

      </div>
    </main>
  )
}

export default Login
