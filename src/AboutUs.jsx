import React from 'react';

function AboutUs() {
  return (
    <div className="aboutus-container">
      <h2>About Paradise Nursery</h2>
      <p>
        Welcome to Paradise Nursery — your online destination for healthy, happy houseplants.
        Paradise Nursery is a family-run online plant shop. We carefully grow, hand-pick, and
        pack every plant so it arrives healthy and ready to thrive in your home.
      </p>
      <p>
        We offer three collections: Air Purifying Plants that freshen your air, Aromatic
        Fragrant Plants that fill your home with calming natural scent, and Medicinal &amp;
        Low-Maintenance Plants that are healing, hardy, and easy to care for — even if you
        are a first-time plant parent.
      </p>
      <p>
        Our mission is simple: make it easy for anyone to bring nature indoors. Every plant
        comes with clear light and water guidance, careful packaging, and friendly support
        from our team at Paradise Nursery.
      </p>
      <div className="aboutus-cards">
        <div>
          <h3>🌿 Hand-picked &amp; Healthy</h3>
          <p>Every plant is inspected before it ships from Paradise Nursery.</p>
        </div>
        <div>
          <h3>💧 Easy Care Guidance</h3>
          <p>Light, water, and care tips included with every order.</p>
        </div>
        <div>
          <h3>🚚 Delivered to Your Door</h3>
          <p>Carefully packed plants, delivered ready to thrive.</p>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
