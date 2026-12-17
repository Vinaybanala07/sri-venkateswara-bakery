
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './ProductDetails.css'

function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetch('http://localhost:8080/api/products')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to fetch product')
        }
        return response.json()
      })
      .then((data) => {
        const selectedProduct = data.find(
          (item) => item.id === Number(id)
        )

        if (!selectedProduct) {
          setError('Product not found')
        } else {
          setProduct(selectedProduct)
        }

        setLoading(false)
      })
      .catch(() => {
        setError('Unable to load product details')
        setLoading(false)
      })
  }, [id])

  const handleAddToCart = () => {
    addToCart(product)
    setMessage('Product added to cart successfully!')
  }

  if (loading) {
    return <p className="details-message">Loading product...</p>
  }

  if (error) {
    return <p className="details-message">{error}</p>
  }

  return (
    <main className="product-details-page">

      <button
        className="back-button"
        onClick={() => navigate('/products')}
      >
        ← Back to Products
      </button>

      <section className="product-details-container">

        <div className="product-details-image">
          <img
            src={`http://localhost:8080/images/${product.imageUrl}`}
            alt={product.name}
          />
        </div>

        <div className="product-details-info">

          <p className="details-category">
            {product.category?.name}
          </p>

          <h1>{product.name}</h1>

          <h2>₹{Number(product.price).toFixed(2)}</h2>

          <p className="details-description">
            {product.description}
          </p>

          <p className="details-stock">
            {product.available && product.stockQuantity > 0
              ? `In Stock (${product.stockQuantity} available)`
              : 'Out of Stock'}
          </p>

          <button
            className="add-to-cart-btn"
            onClick={handleAddToCart}
            disabled={!product.available || product.stockQuantity <= 0}
          >
            Add to Cart
          </button>

          {message && (
            <p className="cart-success-message">{message}</p>
          )}

        </div>

      </section>

    </main>
  )
}

export default ProductDetails
