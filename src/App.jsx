import { useState } from 'react'
import './App.css'

const residencyProperties = [
  {
    id: 1,
    name: 'Modern Downtown Loft',
    location: 'New York, NY',
    price: '$850,000',
    beds: 2,
    baths: 2,
    sqft: '1,200',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&h=400&fit=crop'
  },
  {
    id: 2,
    name: 'Suburban Family Home',
    location: 'Austin, TX',
    price: '$625,000',
    beds: 4,
    baths: 3,
    sqft: '2,400',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop'
  },
  {
    id: 3,
    name: 'Coastal Beach House',
    location: 'Miami, FL',
    price: '$1,200,000',
    beds: 3,
    baths: 2,
    sqft: '1,800',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop'
  }
]

const investmentProperties = [
  {
    id: 1,
    name: 'Downtown Rental Complex',
    location: 'Chicago, IL',
    price: '$2,500,000',
    units: 12,
    yield: '8.5%',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop'
  },
  {
    id: 2,
    name: 'Mixed-Use Development',
    location: 'San Francisco, CA',
    price: '$4,750,000',
    units: 24,
    yield: '7.2%',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop'
  },
  {
    id: 3,
    name: 'Strip Mall Retail',
    location: 'Phoenix, AZ',
    price: '$1,850,000',
    units: 6,
    yield: '9.1%',
    image: 'https://images.unsplash.com/photo-1555636222-cae831e670b3?w=600&h=400&fit=crop'
  }
]

function PropertyCard({ property, type }) {
  return (
    <div className="property-card">
      <img src={property.image} alt={property.name} className="property-image" />
      <div className="property-info">
        <h3 className="property-name">{property.name}</h3>
        <p className="property-location">{property.location}</p>
        <p className="property-price">{property.price}</p>
        <div className="property-details">
          {type === 'residency' ? (
            <>
              <span>{property.beds} beds</span>
              <span>{property.baths} baths</span>
              <span>{property.sqft} sqft</span>
            </>
          ) : (
            <>
              <span>{property.units} units</span>
              <span>{property.yield} yield</span>
            </>
          )}
        </div>
        <button className="property-btn">View Details</button>
      </div>
    </div>
  )
}

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    setMobileMenuOpen(false)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-logo" onClick={() => scrollToSection('home')}>
          Property Ventures
        </div>
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className={mobileMenuOpen ? 'open' : ''}></span>
          <span className={mobileMenuOpen ? 'open' : ''}></span>
          <span className={mobileMenuOpen ? 'open' : ''}></span>
        </button>
        <ul className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
          <li>
            <button
              className={activeSection === 'home' ? 'active' : ''}
              onClick={() => scrollToSection('home')}
            >
              Home
            </button>
          </li>
          <li>
            <button
              className={activeSection === 'residency' ? 'active' : ''}
              onClick={() => scrollToSection('residency')}
            >
              Current Residency
            </button>
          </li>
          <li>
            <button
              className={activeSection === 'investment' ? 'active' : ''}
              onClick={() => scrollToSection('investment')}
            >
              Investment Properties
            </button>
          </li>
          <li>
            <button
              className={activeSection === 'contact' ? 'active' : ''}
              onClick={() => scrollToSection('contact')}
            >
              Contact
            </button>
          </li>
        </ul>
      </nav>

      <section id="home" className="hero-section">
        <div className="hero-content">
          <h1>Find Your Perfect Property</h1>
          <p>Discover exceptional residences and investment opportunities</p>
          <div className="hero-buttons">
            <button onClick={() => scrollToSection('residency')}>Explore Residencies</button>
            <button onClick={() => scrollToSection('investment')}>View Investments</button>
          </div>
        </div>
      </section>

      <section id="residency" className="section">
        <div className="section-header">
          <h2>Current Residency</h2>
          <p>Find your dream home from our curated selection</p>
        </div>
        <div className="property-grid">
          {residencyProperties.map(property => (
            <PropertyCard key={property.id} property={property} type="residency" />
          ))}
        </div>
      </section>

      <section id="investment" className="section alt-section">
        <div className="section-header">
          <h2>Investment Properties</h2>
          <p>Premium real estate investment opportunities</p>
        </div>
        <div className="property-grid">
          {investmentProperties.map(property => (
            <PropertyCard key={property.id} property={property} type="investment" />
          ))}
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="section-header">
          <h2>Get In Touch</h2>
          <p>Ready to find your perfect property? Contact us today.</p>
        </div>
        <div className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message" rows="4"></textarea>
          <button className="submit-btn">Send Message</button>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">Property Ventures</div>
          <p>Your trusted partner in real estate</p>
          <p className="copyright">&copy; 2026 Property Ventures. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App