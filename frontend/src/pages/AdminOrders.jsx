
import { useEffect, useState } from 'react'

function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingOrder, setUpdatingOrder] = useState(null)

  const fetchOrders = async () => {
    try {
      setLoading(true)
      setError('')

      const token = localStorage.getItem('token')

      if (!token) {
        throw new Error('Please login as admin.')
      }

      const response = await fetch(
        'http://localhost:8080/api/orders/admin/all',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json().catch(() => [])

      if (!response.ok) {
        throw new Error(
          data.message || 'Failed to fetch orders.'
        )
      }

      setOrders(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem('token')

      setUpdatingOrder(orderId)

      const response = await fetch(
        `http://localhost:8080/api/orders/admin/${orderId}/status`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      )

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          data.message || 'Failed to update order status.'
        )
      }

      await fetchOrders()

      alert(`Order #${orderId} updated successfully!`)
    } catch (err) {
      alert(err.message)
    } finally {
      setUpdatingOrder(null)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  if (loading) {
    return <h2>Loading orders...</h2>
  }

  if (error) {
    return <h2>{error}</h2>
  }

  return (
    <main className="admin-orders-page">
      <h1>Admin - All Orders</h1>

      <p>Total Orders: {orders.length}</p>

      <button onClick={fetchOrders}>
        Refresh Orders
      </button>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <section key={order.orderId}>
            <hr />

            <h2>Order #{order.orderId}</h2>

            <p>
              Customer: {order.customerName}
            </p>

            <p>
              Date: {new Date(order.createdAt).toLocaleString()}
            </p>

            <p>
              Total: ₹
              {Number(order.totalAmount).toFixed(2)}
            </p>

            <p>
              Current Status: <strong>{order.status}</strong>
            </p>

            <label>Update Order Status: </label>

            <select
              value={order.status}
              disabled={
                updatingOrder === order.orderId ||
                order.status === 'CANCELLED' ||
                order.status === 'DELIVERED'
              }
              onChange={(e) =>
                updateOrderStatus(
                  order.orderId,
                  e.target.value
                )
              }
            >
              <option value="PLACED">PLACED</option>
              <option value="CONFIRMED">CONFIRMED</option>
              <option value="PREPARING">PREPARING</option>
              <option value="OUT_FOR_DELIVERY">
                OUT_FOR_DELIVERY
              </option>
              <option value="DELIVERED">DELIVERED</option>
              <option value="CANCELLED">CANCELLED</option>
            </select>

            {updatingOrder === order.orderId && (
              <p>Updating status...</p>
            )}

            <h3>Order Items</h3>

            {order.items?.map((item) => (
              <div key={item.productId}>
                <p>
                  {item.productName} × {item.quantity}
                </p>

                <p>
                  Unit Price: ₹
                  {Number(item.unitPrice).toFixed(2)}
                </p>

                <p>
                  Subtotal: ₹
                  {Number(item.subtotal).toFixed(2)}
                </p>
              </div>
            ))}
          </section>
        ))
      )}
    </main>
  )
}

export default AdminOrders
