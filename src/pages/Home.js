import React, { useState } from "react";

function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const products = [
    {
      _id: 1,
      name: "iPhone 15",
      category: "Mobile",
      description: "Latest Apple smartphone",
      price: 79999,
      image: "https://picsum.photos/300?1"
    },
    {
      _id: 2,
      name: "Samsung Galaxy S24",
      category: "Mobile",
      description: "Premium Android phone",
      price: 69999,
      image: "https://picsum.photos/300?2"
    },
    {
      _id: 3,
      name: "MacBook Air M3",
      category: "Laptop",
      description: "Powerful Apple laptop",
      price: 109999,
      image: "https://picsum.photos/300?3"
    },
    {
      _id: 4,
      name: "Dell XPS 13",
      category: "Laptop",
      description: "Ultra portable laptop",
      price: 89999,
      image: "https://picsum.photos/300?4"
    },
    {
      _id: 5,
      name: "Men T-Shirt",
      category: "Fashion",
      description: "Comfortable cotton wear",
      price: 999,
      image: "https://picsum.photos/300?5"
    },
    {
      _id: 6,
      name: "Women Jacket",
      category: "Fashion",
      description: "Stylish winter jacket",
      price: 2499,
      image: "https://picsum.photos/300?6"
    },
    {
      _id: 7,
      name: "Realme Narzo",
      category: "Mobile",
      description: "Budget smartphone",
      price: 15999,
      image: "https://picsum.photos/300?7"
    },
    {
      _id: 8,
      name: "HP Pavilion",
      category: "Laptop",
      description: "Student laptop",
      price: 54999,
      image: "https://picsum.photos/300?8"
    }
  ];

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added To Cart");
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>ShopSphere</h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          marginBottom: "30px"
        }}
      >
        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Mobile">Mobile</option>
          <option value="Laptop">Laptop</option>
          <option value="Fashion">Fashion</option>
        </select>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))",
          gap: "20px"
        }}
      >
        {filteredProducts.map((product) => (
          <div
            key={product._id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px"
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover"
              }}
            />

            <h3>{product.name}</h3>
            <p>{product.category}</p>
            <p>{product.description}</p>
            <h4>₹{product.price}</h4>

            <button onClick={() => addToCart(product)}>
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;  