
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useState } from 'react'
import './Navbar.css'

function Navbar() {
  const { cartCount } = useCart()
  const navigate = useNavigate()

  const [showProfile, setShowProfile] = useState(false)

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user')
    return savedUser ? JSON.parse(savedUser) : null
  })

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    setUser(null)
    setShowProfile(false)

    navigate('/')
  }

  return (
    <nav className="navbar">

      <Link to="/" className="navbar-logo">
        <h2>Sri Venkateswara Bakery</h2>
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
      </div>

      <div className="navbar-right">

        <Link to="/cart" className="navbar-cart">
          🛒 Cart
          <span className="cart-count">{cartCount}</span>
        </Link>

        <div className="profile-container">

          <button
            className="profile-btn"
            onClick={() => setShowProfile(!showProfile)}
          >
            👤 Profile
          </button>

          {showProfile && (
            <div className="profile-dropdown">

              {user ? (
                <>
                  <p>Welcome, {user.name}</p>

                 <Link
  to="/my-orders"
  onClick={() => setShowProfile(false)}
>
  My Orders
</Link>

                  <button onClick={handleLogout}>
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setShowProfile(false)}
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={() => setShowProfile(false)}
                  >
                    Register
                  </Link>
                </>
              )}

            </div>
          )}

        </div>

        <Link to="/contact" className="navbar-contact">
          Contact
        </Link>

      </div>
    </nav>
  )
}

export default Navbar
