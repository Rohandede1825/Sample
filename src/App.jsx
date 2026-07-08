import "./App.css";

function App() {
  const features = [
    {
      title: "Fast Performance",
      description: "Optimized for speed and a smooth user experience."
    },
    {
      title: "Responsive Design",
      description: "Looks great on desktop, tablet, and mobile devices."
    },
    {
      title: "Secure Platform",
      description: "Built with modern development practices."
    },
    {
      title: "Easy to Customize",
      description: "Simple structure that's easy to extend."
    }
  ];

  return (
    <div className="app">
      <nav className="navbar">
        <h2>BrandName</h2>

        <ul>
          <li>Home</li>
          <li>Features</li>
          <li>Pricing</li>
          <li>Contact</li>
        </ul>

        <button>Sign Up</button>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Build Something</h1>
          <br />

          <p>
            A clean and modern landing page built with React. Perfect for
            startups, portfolios, or SaaS products.
          </p>

          <div className="hero-buttons">
            <button>Get Started</button>
            <button className="secondary">Learn More</button>
          </div>
        </div>

        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=600"
          alt="Technology"
        />
      </section>

      <section className="features">
        <h2>Features</h2>

        <div className="grid">
          {features.map((feature, index) => (
            <div className="card" key={index}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>Ready to Start?</h2>
        <p>Create beautiful web experiences with React.</p>
        <button>Start Free</button>
      </section>

      <footer>
        <p>© 2026 BrandName. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;