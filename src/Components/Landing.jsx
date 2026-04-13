import React from "react";

function Landing() {
  return (
    <>
      <section className="landing-hero text-white py-5" id="Home">
        <div className="landing-bg-orb landing-bg-orb-one"></div>
        <div className="landing-bg-orb landing-bg-orb-two"></div>
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-6 text-center text-lg-start">
              <span className="landing-badge">Premium Furniture Collection</span>
              <h1 className="display-4 fw-bold mb-3 mt-3 landing-title">
                Modern Interior Design Studio
              </h1>
              <p className="landing-subtitle mb-4">
                Comfort • Elegance • Durability
              </p>
              <p className="landing-description mb-4">
                Transform your space with thoughtfully crafted pieces that blend
                style, comfort, and long-lasting quality.
              </p>
              <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-lg-start">
                <a href="#shop" className="btn landing-btn-primary">
                  Shop Now
                </a>
                <a href="#about" className="btn landing-btn-secondary">
                  Learn More
                </a>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="landing-sofa-wrapper mx-auto">
                <img
                  src="https://themewagon.github.io/furni/images/couch.png"
                  alt="Elegant white sofa in a modern living room"
                  className="img-fluid landing-sofa"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="landing-room-section py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-12 col-md-6">
              <div className="landing-room-text">
                <h2 className="fw-bold mb-3 text-success">
                  A Room Made For Slow Mornings
                </h2>
                <p className="text-muted mb-3">
                  Create a calm, modern living space with soft tones, clean
                  lines, and furniture that feels as good as it looks.
                </p>
                <p className="text-muted mb-4">
                  Mix sofas, accent chairs, and wooden tables to build a room
                  that is perfect for reading, relaxing, and hosting friends.
                </p>
                <a href="#shop" className="btn landing-btn-primary">
                  Explore Collection
                </a>
              </div>
            </div>
            <div className="col-12 col-md-6">
              <div className="landing-room-image-wrapper">
                <img
                  src="https://images.pexels.com/photos/1571470/pexels-photo-1571470.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Modern living room furniture setup"
                  className="img-fluid landing-room-image"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Landing;
