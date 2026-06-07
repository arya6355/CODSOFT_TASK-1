import React from "react";

function Register() {
  return (
    <div style={{ padding: "50px" }}>
      <h1>Register</h1>

      <input
        placeholder="Name"
        style={{
          width: "300px",
          padding: "10px",
          display: "block",
          marginBottom: "10px"
        }}
      />

      <input
        type="email"
        placeholder="Email"
        style={{
          width: "300px",
          padding: "10px",
          display: "block",
          marginBottom: "10px"
        }}
      />

      <input
        type="password"
        placeholder="Password"
        style={{
          width: "300px",
          padding: "10px",
          display: "block",
          marginBottom: "10px"
        }}
      />

      <button>Register</button>
    </div>
  );
}

export default Register;     