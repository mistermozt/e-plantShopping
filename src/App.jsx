import React, { useState } from 'react';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  const handleHomeClick = () => {
    setShowProductList(false);
  };

  return (
    <div className="app-container">
      <div className={`landing-page ${showProductList ? 'hidden' : ''}`}>
        <div className="landing-overlay">
          <p>PARADISE NURSERY</p>
          <h1>Welcome to Paradise Nursery</h1>
          <p>
            Bring nature home. Discover healthy, hand-picked houseplants —
            air-purifying, aromatic, and medicinal — delivered ready to thrive in your space.
          </p>
          <button className="get-started-button" onClick={handleGetStartedClick}>
            Get Started
          </button>
        </div>
        <AboutUs />
      </div>
      <div className={`product-list-container ${showProductList ? 'visible' : ''}`}>
        <ProductList onHomeClick={handleHomeClick} />
      </div>
    </div>
  );
}

export default App;
