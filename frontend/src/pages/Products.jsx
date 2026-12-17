
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Products.css'

function Products() {
  const [products, setProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const navigate = useNavigate()

  // Fetch products from Spring Boot backend
  useEffect(() => {
    fetch('http://localhost:8080/api/products')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch products')
        }
        return response.json()
      })
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error('Error fetching products:', error)
        setError('Unable to load products. Please try again.')
        setLoading(false)
      })
  }, [])

  // Category filter
  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter(
          (product) => product.category?.name === selectedCategory
        )

  return (
    <main className="all-products-page">

      <section className="products-hero">
        <p>OUR BAKERY COLLECTION</p>
        <h1>Freshly Baked Goodness</h1>
        <span>
          Explore our delicious range of cakes, pastries and cookies.
        </span>
      </section>

      <section className="all-products">
        <h2>Our Products</h2>

        <div className="category-filters">
          {['All', 'Cakes', 'Pastries', 'Cookies'].map((category) => (
            <button
              key={category}
              className={selectedCategory === category ? 'active' : ''}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {loading && (
          <p className="empty-products">Loading products...</p>
        )}

        {error && (
          <p className="empty-products">{error}</p>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <p className="empty-products">
            No products available in this category.
          </p>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <div className="product-card" key={product.id}>

                <div className="product-image">
                  <img
                    src={`http://localhost:8080/images/${product.imageUrl}`}
                    alt={product.name}
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                  <span>Freshly Baked</span>
                </div>

                <div className="product-info">
                  <p className="product-category">
                    {product.category?.name}
                  </p>

                  <h3>{product.name}</h3>

                  <p className="product-description">
                    {product.description}
                  </p>

                  <div className="product-bottom">
                    <strong>₹{Number(product.price).toFixed(2)}</strong>

                    <span>
                      {product.available && product.stockQuantity > 0
                        ? 'Available'
                        : 'Out of Stock'}
                    </span>
                  </div>

                  <button
                    className="view-details-btn"
                    onClick={() => navigate(`/products/${product.id}`)}
                  >
                    View Details
                  </button>

                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </main>
  )
}

export default Products
