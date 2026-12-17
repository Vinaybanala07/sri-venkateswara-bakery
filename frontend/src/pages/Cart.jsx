
import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'
import './Cart.css'

function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart()

  const navigate = useNavigate()

  const handleCheckout = () => {
    const token = localStorage.getItem('token')

    if (!token) {
      navigate('/login', {
        state: { from: '/checkout' },
      })
      return
    }

    navigate('/checkout')
  }

  return (
    <main className="cart-page">

      <h1>My Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty!</h2>
          <p>Looks like you haven't added anything yet.</p>

          <button onClick={() => navigate('/products')}>
            Explore Products
          </button>
        </div>
      ) : (
        <div className="cart-container">

          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>

                <img
                  src={`http://localhost:8080/images/${item.imageUrl}`}
                  alt={item.name}
                />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>

                  <p>₹{Number(item.price).toFixed(2)}</p>

                  <div className="quantity-controls">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>

                <strong>
                  ₹{(item.price * item.quantity).toFixed(2)}
                </strong>

              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div>
              <span>Total Items</span>
              <strong>
                {cartItems.reduce(
                  (total, item) => total + item.quantity,
                  0
                )}
              </strong>
            </div>

            <div>
              <span>Total Amount</span>
              <strong>₹{cartTotal.toFixed(2)}</strong>
            </div>

            <button
              className="checkout-btn"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </button>
          </div>

        </div>
      )}

    </main>
  )
}

export default Cart
