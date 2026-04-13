import React from "react";
import "./Shop.css"

function Shop({ addToCart }) {

  const products = [
    {
      name: "Modern Sofa",
      price: 25000,
      image: "https://png.pngtree.com/png-vector/20240328/ourmid/pngtree-modern-luxury-blue-sofa-front-view-transparent-backround-png-image_12248241.png"
    },
    {
      name: "Stylish Chair",
      price: 8500,
      image: "https://tse1.mm.bing.net/th/id/OIP.gNS6w4KW-BwzEG-5wB89TQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
      name: "Wooden Table",
      price: 12000,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTag6tIYfhgkqVpx74A4GX4kT1g6-xwdbPSkA&s"
    },
    {
      name: "Luxury Bed",
      price: 35000,
      image: "https://static.vecteezy.com/system/resources/thumbnails/039/630/628/small/ai-generated-modern-luxury-white-bed-with-pillows-room-furniture-interior-bedroom-living-room-isolated-transparent-background-free-png.png"
    },
    {
      name: "Office Chair",
      price: 9500,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEXdMvecx3MLbKPp3VueA2JxwqKlNiaw5Uww&s"
    },
    {
      name: "Dining Table",
      price: 28000,
      image: "https://png.pngtree.com/png-clipart/20220110/original/pngtree-dining-table-png-image_7042124.png"
    },
    {
      name: "Single Sofa",
      price: 15000,
      image: "https://png.pngtree.com/png-vector/20240716/ourmid/pngtree-green-velvet-single-sofa-chair-png-image_13105642.png"
    },
    {
      name: "Wooden Stool",
      price: 4500,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIiS-pulUAMYHIpaXEyEGyJLugHJk3SPxW5A&s"
    }
  ];

  return (
    <section className="container my-5 section-surface" id="shop">
      <h2 className="text-center mb-4 text-success fw-bold">Shop</h2>
      <p className="text-center text-muted mb-5">
        Discover premium furniture designed for comfort, durability, and modern living.
      </p>
      <div className="row g-4">
        {products.map((item, index) => (
          <div
            key={index}
            className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex"
          >
            <div className="card product-card shadow-sm flex-fill h-100">
              <div className="product-image-wrapper">
                <img
                  src={item.image}
                  alt={item.name}
                  className="card-img-top product-image"
                />
              </div>
              <div className="card-body d-flex flex-column text-center">
                <h5 className="card-title mb-2">{item.name}</h5>
                <p className="card-text text-success fw-semibold mb-3">
                  ₹{item.price.toLocaleString("en-IN")}
                </p>
                <button
                  className="btn landing-btn-primary mt-auto"
                  onClick={() => addToCart(item.name, item.price)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Shop;
