import React, { useState } from "react";

function Checkout() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [phone, setPhone] = useState("");

  const placeOrder = () => {
    if (
      !name ||
      !address ||
      !city ||
      !pincode ||
      !phone
    ) {
      alert("Please Fill All Fields");
      return;
    }

    alert("Order Placed Successfully!");

    localStorage.removeItem("cart");

    setName("");
    setAddress("");
    setCity("");
    setPincode("");
    setPhone("");
  };

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "600px",
        margin: "auto"
      }}
    >
      <h1>Checkout</h1>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "10px"
        }}
      />

      <input
        type="text"
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "10px"
        }}
      />

      <input
        type="text"
        placeholder="City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "10px"
        }}
      />

      <input
        type="text"
        placeholder="Pincode"
        value={pincode}
        onChange={(e) => setPincode(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "10px"
        }}
      />

      <input
        type="text"
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "20px"
        }}
      />

      <button
        onClick={placeOrder}
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor: "#16a34a",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Place Order
      </button>
    </div>
  );
}

export default Checkout;    