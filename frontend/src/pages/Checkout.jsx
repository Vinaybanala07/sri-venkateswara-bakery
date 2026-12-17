
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

function Checkout() {
  const { cartItems, cartTotal } = useCart()
  const navigate = useNavigate()

  const [address, setAddress] = useState({
    name: '',
    phone: '',
    houseNumber: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    setError('')
    setSuccess('')

    if (address.phone.length !== 10) {
      setError('Enter a valid 10-digit phone number.')
      return
    }

    if (!/^\d{6}$/.test(address.pincode)) {
      setError('Enter a valid 6-digit pincode.')
      return
    }

    localStorage.setItem(
      'bakeryDeliveryAddress',
      JSON.stringify(address)
    )

    setSuccess('Delivery address saved successfully!')
  }

  return (
    <main className="checkout-page">

      <h1>Checkout</h1>

      {cartItems.length === 0 ? (
        <div>
          <h2>Your cart is empty!</h2>
          <button onClick={() => navigate('/products')}>
            Explore Products
          </button>
        </div>
      ) : (
        <div className="checkout-container">

          <section className="address-section">
            <h2>Delivery Address</h2>

            <form onSubmit={handleSubmit}>

              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={address.name}
                onChange={handleChange}
                required
              />

              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter 10-digit phone number"
                value={address.phone}
                onChange={handleChange}
                maxLength={10}
                pattern="[0-9]{10}"
                required
              />

              <label>House / Flat Number</label>
              <input
                type="text"
                name="houseNumber"
                placeholder="Enter house or flat number"
                value={address.houseNumber}
                onChange={handleChange}
                required
              />

              <label>Street / Area</label>
              <input
                type="text"
                name="street"
                placeholder="Enter street or area"
                value={address.street}
                onChange={handleChange}
                required
              />

              <label>City</label>
              <input
                type="text"
                name="city"
                placeholder="Enter city"
                value={address.city}
                onChange={handleChange}
                required
              />

              <label>State</label>
              <input
                type="text"
                name="state"
                placeholder="Enter state"
                value={address.state}
                onChange={handleChange}
                required
              />

              <label>Pincode</label>
              <input
                type="text"
                name="pincode"
                placeholder="Enter 6-digit pincode"
                value={address.pincode}
                onChange={handleChange}
                maxLength={6}
                pattern="[0-9]{6}"
                required
              />

              {error && <p>{error}</p>}
              {success && <p>{success}</p>}

              <button type="submit">
                Save Delivery Address
              </button>

            </form>
          </section>

          <section className="checkout-summary">
            <h2>Order Summary</h2>

            {cartItems.map((item) => (
              <div key={item.id}>
                <p>
                  {item.name} × {item.quantity}
                </p>
                <strong>
                  ₹{(item.price * item.quantity).toFixed(2)}
                </strong>
              </div>
            ))}

            <hr />

            <h3>
              Total Amount: ₹{cartTotal.toFixed(2)}
            </h3>
          </section>

        </div>
      )}

    </main>
  )
}

export default Checkout
