
import { Routes, Route, Link, useLocation } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Register from './pages/Register'
import Login from './pages/Login'
import Checkout from './pages/Checkout'
import MyOrders from './pages/MyOrders'
import AdminOrders from './pages/AdminOrders'

import './App.css'

function App() {
  const location = useLocation()

  const isAuthPage =
    location.pathname === '/login' ||
    location.pathname === '/register'

  const isCheckoutPage =
    location.pathname === '/checkout'

  return (
    <>
      {isAuthPage ? (
        <header className="auth-header">
          <Link to="/" className="auth-logo">
            Sri Venkateswara Bakery
          </Link>
        </header>
      ) : (
        <Navbar />
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
      </Routes>

      {!isAuthPage && !isCheckoutPage && <Footer />}
    </>
  )
}

export default App
