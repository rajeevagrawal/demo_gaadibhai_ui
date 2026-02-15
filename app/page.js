const featuredVehicles = [
  {
    id: 1,
    name: "Maruti Swift VXI",
    price: "₹5.45 Lakh",
    kms: "42,000 km",
    fuel: "Petrol",
    city: "Delhi"
  },
  {
    id: 2,
    name: "Hyundai Creta SX",
    price: "₹9.90 Lakh",
    kms: "31,500 km",
    fuel: "Diesel",
    city: "Noida"
  },
  {
    id: 3,
    name: "Honda City ZX",
    price: "₹8.15 Lakh",
    kms: "28,200 km",
    fuel: "Petrol",
    city: "Gurugram"
  },
  {
    id: 4,
    name: "Tata Nexon XZ+",
    price: "₹7.75 Lakh",
    kms: "36,000 km",
    fuel: "Petrol",
    city: "Faridabad"
  }
];

export default function HomePage() {
  return (
    <main>
      <header className="topbar">
        <div className="container topbar-content">
          <h1>GaadiBhai Demo</h1>
          <nav>
            <a href="#buy">Buy Car</a>
            <a href="#sell">Sell Car</a>
            <a href="#featured">Featured</a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Trusted Used Cars Marketplace</p>
            <h2>Find your next car in minutes.</h2>
            <p>
              Browse inspected vehicles, compare prices, and connect with
              verified sellers across major cities.
            </p>
            <div className="hero-actions">
              <a href="#featured" className="btn btn-primary">
                Explore Cars
              </a>
              <a href="#sell" className="btn btn-secondary">
                List Your Car
              </a>
            </div>
          </div>
          <div className="search-card" id="buy">
            <h3>Quick Search</h3>
            <form>
              <label htmlFor="brand">Brand</label>
              <select id="brand" defaultValue="">
                <option value="" disabled>
                  Select brand
                </option>
                <option>Maruti</option>
                <option>Hyundai</option>
                <option>Honda</option>
                <option>Tata</option>
              </select>

              <label htmlFor="budget">Budget</label>
              <select id="budget" defaultValue="">
                <option value="" disabled>
                  Select budget
                </option>
                <option>Under ₹5 Lakh</option>
                <option>₹5 Lakh - ₹10 Lakh</option>
                <option>Above ₹10 Lakh</option>
              </select>

              <label htmlFor="city">City</label>
              <select id="city" defaultValue="">
                <option value="" disabled>
                  Select city
                </option>
                <option>Delhi</option>
                <option>Noida</option>
                <option>Gurugram</option>
                <option>Faridabad</option>
              </select>

              <button type="submit" className="btn btn-primary btn-full">
                Search Cars
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container stats-grid">
          <article>
            <h3>10,000+</h3>
            <p>Cars listed</p>
          </article>
          <article>
            <h3>120+</h3>
            <p>Partner dealers</p>
          </article>
          <article>
            <h3>4.8/5</h3>
            <p>Average customer rating</p>
          </article>
        </div>
      </section>

      <section className="featured container" id="featured">
        <div className="section-head">
          <h2>Featured Cars</h2>
          <a href="#buy">View All</a>
        </div>
        <div className="cards">
          {featuredVehicles.map((vehicle) => (
            <article key={vehicle.id} className="card">
              <div className="image-placeholder">Vehicle Photo</div>
              <h3>{vehicle.name}</h3>
              <p className="price">{vehicle.price}</p>
              <ul>
                <li>{vehicle.kms}</li>
                <li>{vehicle.fuel}</li>
                <li>{vehicle.city}</li>
              </ul>
              <button className="btn btn-secondary btn-full">View Details</button>
            </article>
          ))}
        </div>
      </section>

      <section className="sell" id="sell">
        <div className="container sell-content">
          <h2>Want to sell your car?</h2>
          <p>
            Get instant valuation, free inspection support, and serious buyers
            in your city.
          </p>
          <a href="#sell" className="btn btn-primary">
            Start Selling
          </a>
        </div>
      </section>
    </main>
  );
}
