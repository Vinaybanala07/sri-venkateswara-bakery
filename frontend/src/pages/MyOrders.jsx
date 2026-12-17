
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function MyOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const navigate = useNavigate()

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem('token')

      if (!token) {
        navigate('/login', {
          state: { from: '/my-orders' }
        })
        return
      }

      try {
        const response = await fetch(
          'http://localhost:8080/api/orders/my-orders',
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          }
        )

        if (!response.ok) {
          throw new Error('Unable to fetch your orders.')
        }

        const data = await response.json()
        setOrders(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [navigate])

  if (loading) {
    return <div className="my-orders-page">Loading your orders...</div>
  }

  if (error) {
    return <div className="my-orders-page">{error}</div>
  }

  return (
    <div className="my-orders-page">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <div>
          <p>You haven't placed any orders yet.</p>
          <button onClick={() => navigate('/products')}>
            Explore Products
          </button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order.orderId}>
              <h3>Order #{order.orderId}</h3>

              <p>
                Date: {new Date(order.createdAt).toLocaleString()}
              </p>

              <p>
                Total: ₹{Number(order.totalAmount).toFixed(2)}
              </p>

              <p>
                Status: <strong>{order.status}</strong>
              </p>

              <div>
                {order.items.map((item) => (
                  <p key={item.productId}>
                    {item.productName} × {item.quantity}
                    {' '} - ₹{Number(item.subtotal).toFixed(2)}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyOrders
