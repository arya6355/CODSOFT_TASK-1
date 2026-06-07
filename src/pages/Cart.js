import React, { useEffect, useState } from "react";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(items);
  }, []);

  const removeItem = (indexToRemove) => {
    const updatedCart = cartItems.filter(
      (_, index) => index !== indexToRemove
    );

    setCartItems(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );
  };

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        backgroundColor: "#f5f5f5"
      }}
    >
      <h1>🛒 Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <h3>No Items In Cart</h3>
      ) : (
        <>
          {cartItems.map((item, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "white",
                borderRadius: "10px",
                padding: "15px",
                marginBottom: "15px",
                boxShadow: "0px 2px 8px rgba(0,0,0,0.1)"
              }}
            >
              <h3>{item.name}</h3>

              <p>
                <strong>Category:</strong> {item.category}
              </p>

              <p>
                <strong>Price:</strong> ₹ {item.price}
              </p>

              <button
                onClick={() => removeItem(index)}
                style={{
                  backgroundColor: "#dc2626",
                  color: "white",
                  border: "none",
                  padding: "10px 15px",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
              >
                Remove
              </button>
            </div>
          ))}

          <div
            style={{
              marginTop: "20px",
              padding: "20px",
              backgroundColor: "white",
              borderRadius: "10px",
              boxShadow: "0px 2px 8px rgba(0,0,0,0.1)"
            }}
          >
            <h2>Total Amount: ₹ {totalAmount}</h2>
            <a
  href="/checkout"
  style={{
    textDecoration: "none"
  }}
>
  <button
    style={{
      marginTop: "15px",
      padding: "12px",
      width: "100%",
      backgroundColor: "#16a34a",
      color: "white",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer"
    }}
  >
    Proceed To Checkout
  </button>
</a>    
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;     