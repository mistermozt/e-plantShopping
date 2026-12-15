import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './App.css';

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);
  const [showPlants, setShowPlants] = useState(true);
  const [addedToCart, setAddedToCart] = useState({});

  const calculateTotalQuantity = () => {
    return cartItems ? cartItems.reduce((total, item) => total + item.quantity, 0) : 0;
  };

  const handleAddToCart = (product) => {
    dispatch(addItem(product));
    setAddedToCart((prev) => ({
      ...prev,
      [product.name]: true,
    }));
  };

  const handleCartClick = () => {
    setShowCart(true);
    setShowPlants(false);
  };

  const handlePlantsClick = () => {
    setShowPlants(true);
    setShowCart(false);
  };

  const handleHomeClick = () => {
    if (onHomeClick) {
      onHomeClick();
    }
  };

  const handleParadiseNurseryClick = () => {
    if (onHomeClick) {
      onHomeClick();
    }
  };

  const handleContinueShopping = (e) => {
    if (e) e.preventDefault();
    setShowCart(false);
    setShowPlants(true);
  };

  const plantsArray = [
    {
      category: 'Air Purifying Plants',
      description: 'Natural air cleaners that filter toxins and freshen your home, even in low light.',
      plants: [
        { name: 'Snake Plant', image: 'https://i.pinimg.com/originals/d8/9e/49/d89e49ac4ceb4c0b6174cafbfc51136b.jpg', description: 'Tall, sculptural leaves that purify air and thrive on neglect.', cost: '$15' },
        { name: 'Spider Plant', image: 'https://153496618.cdn6.editmysite.com/uploads/1/5/3/4/153496618/XXI3KAPQT72XJ7UHAKYJN2SA.jpeg?width=2400&optimize=medium', description: 'Arching striped leaves with baby plantlets. Pet-friendly and easy.', cost: '$12' },
        { name: 'Peace Lily', image: 'https://assets.zeezest.com/images/PROD_Home-Gardening-Peace-Lily_1619440495219.jpg', description: 'Glossy leaves and white blooms. Loves shade and cleans the air.', cost: '$18' },
        { name: 'Boston Fern', image: 'https://gardengoodsdirect.com/cdn/shop/files/boston-fern-15620151803946_1200x1200.jpg?v=1715970756', description: 'Lush, feathery fronds that love humidity and bright indirect light.', cost: '$14' },
        { name: 'Rubber Plant', image: 'https://www.bomagardencentre.co.uk/files/images/webshop/ficus-elastica-pot-size-24cm-rubber-plant-1080x1080-65a167b1d7fa3_src.webp', description: 'Bold glossy leaves. A statement plant that grows tall with little fuss.', cost: '$20' },
        { name: 'Golden Pothos', image: 'https://cdn.bestplantnursery.com/2026/07/golden-pothos-live-plant-set-of-2-5-8-in-tall-4-in-3-b6be5a2b-768x768.webp', description: 'Trailing golden vines that grow fast in any light. Perfect for shelves.', cost: '$13' },
      ],
    },
    {
      category: 'Aromatic Fragrant Plants',
      description: 'Fragrant herbs and blooms that fill your home with calming, natural scent.',
      plants: [
        { name: 'Lavender', image: 'https://leafyzen.com/media/images/A-healthy-lavender-plant-blooming-in-a-terracotta-_1777399036723242056.webp', description: 'Calming purple blooms with a soothing scent. Loves sun and dry soil.', cost: '$16' },
        { name: 'Jasmine', image: 'https://cdn.storehippo.com/s/6176774ef575bbd2b3331c8a/ms.files/uploads/Jasmine.png', description: 'Sweet white flowers with an unforgettable evening fragrance.', cost: '$17' },
        { name: 'Rosemary', image: 'https://theaffordableorganicstore.com/cdn/shop/files/Rosemary_plant.webp?v=1772700894', description: 'Woody, fragrant herb for cooking and for scenting a sunny windowsill.', cost: '$11' },
        { name: 'Mint', image: 'https://secretgarden.ro/cdn/shop/files/menta-ananas-mentha-suaveolens-3.jpg?v=1795292111&width=3840', description: 'Cool, fast-growing herb for teas, cooking, and fresh scent.', cost: '$9' },
        { name: 'Basil', image: 'https://mumcblog.org/wp-content/uploads/2025/01/basilic-pot.png', description: 'Sun-loving kitchen classic with sweet, peppery leaves.', cost: '$10' },
        { name: 'Peppermint', image: 'https://storage.needpix.com/rsynced_images/peppermint-plant-1475509683Bgf.jpg', description: 'Bright, cooling mint with a crisp scent. Great for tea and garnish.', cost: '$9' },
      ],
    },
    {
      category: 'Medicinal & Low-Maintenance Plants',
      description: 'Healing favorites and nearly unkillable easy-care plants for every lifestyle.',
      plants: [
        { name: 'Aloe Vera', image: 'https://media.thenatureofhome.com/wp-content/uploads/2024/06/Aloe_Vera_dp79635078.jpg?w=1024', description: 'Soothing gel for burns and skin care. Drought-tolerant and sunny.', cost: '$10' },
        { name: 'Echinacea', image: 'https://cdn.shopify.com/s/files/1/0620/2749/7724/files/echinacea-root-purple-shk-2.jpg?v=1726585179', description: 'Purple coneflower traditionally used to support immunity.', cost: '$14' },
        { name: 'Chamomile', image: 'https://chive.com/cdn/shop/files/Chamomile-Meta.jpg?v=1787174251&width=2000', description: 'Tiny daisy-like blooms for calming tea and restful evenings.', cost: '$12' },
        { name: 'ZZ Plant', image: 'https://www.thealtermind.com/_next/image?url=%2Fimages%2Fplate-zz.jpg&w=3840&q=75', description: 'Glossy, drought-proof leaves. Thrives in low light and forgetful care.', cost: '$19' },
        { name: 'Monstera Deliciosa', image: 'https://i.pinimg.com/originals/ca/53/23/ca53235671629a8b7520a9bb7cc08908.jpg', description: 'Iconic split leaves. Bold, tropical, and surprisingly easy.', cost: '$30' },
        { name: 'Echeveria Succulent', image: 'https://i.pinimg.com/originals/e2/8a/d2/e28ad26355fd6bef026c7e6c5fe7aac8.jpg', description: 'Rosette succulent that needs little water and lots of light.', cost: '$8' },
      ],
    },
  ];

  return (
    <div>
      {/* Navbar — rendered outside the switch, so it shows on BOTH Product Listing and Cart pages */}
      <nav className="navbar">
        <button onClick={handleParadiseNurseryClick}>🌿 Paradise Nursery</button>
        <div className="nav-links">
          <button onClick={handleHomeClick}>Home</button>
          <button onClick={handlePlantsClick}>Plants</button>
          <button onClick={handleCartClick}>
            🛒 Cart<span className="cart_quantity_count">{calculateTotalQuantity()}</span>
          </button>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-grid">
          <h1>Our Plants</h1>
          <p>Choose from air-purifying, aromatic, and medicinal favorites.</p>
          {plantsArray.map((category, index) => (
            <div key={index}>
              <h1>{category.category}</h1>
              <p>{category.description}</p>
              <div className="product-list">
                {category.plants.map((plant, plantIndex) => (
                  <div className="product-card" key={plantIndex}>
                    <img className="product-image" src={plant.image} alt={plant.name} />
                    <div className="product-title">{plant.name}</div>
                    <div className="product-description">{plant.description}</div>
                    <div className="product-cost">{plant.cost}</div>
                    <button
                      className="product-button"
                      disabled={addedToCart[plant.name]}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
