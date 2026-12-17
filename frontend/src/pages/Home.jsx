
function Home() {
  return (
    <main>
      <section className="hero">
        <p className="hero-tagline">FRESHLY BAKED, EVERY DAY</p>

        <h1>
          A Little Piece of
          <br />
          <span>Happiness</span> in Every Bite
        </h1>

        <p className="hero-description">
          Freshly baked cakes, pastries and delicious treats
          made with love for every special moment.
        </p>

        <button className="hero-button">
          Explore Our Products
        </button>
      </section>

      <section className="products-section">
        <p className="section-tagline">OUR SPECIALITIES</p>

        <h2>Made Fresh, Just for You</h2>

        <p className="section-description">
          Discover our delicious collection of freshly baked treats.
        </p>

        <div className="products-container">
          <div className="product-card">
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600"
              alt="Chocolate cake"
            />
            <div className="product-info">
              <h3>Delicious Cakes</h3>
              <p>Perfect cakes for every celebration.</p>
              <span>Explore Collection →</span>
            </div>
          </div>

          <div className="product-card">
            <img
              src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600"
              alt="Fresh pastries"
            />
            <div className="product-info">
              <h3>Fresh Pastries</h3>
              <p>Soft, creamy and freshly prepared.</p>
              <span>Explore Collection →</span>
            </div>
          </div>

          <div className="product-card">
            <img
              src="https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600"
              alt="Cookies"
            />
            <div className="product-info">
              <h3>Crunchy Cookies</h3>
              <p>Delightful bites for every moment.</p>
              <span>Explore Collection →</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
