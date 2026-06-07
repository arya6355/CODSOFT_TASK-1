import React from "react";

function Login() {
  return (
    <div style={{ padding: "50px" }}>
      <h1>Login</h1>

      <input
        type="email"
        placeholder="Enter Email"
        style={{
          width: "300px",
          padding: "10px",
          display: "block",
          marginBottom: "10px"
        }}
      />

      <input
        type="password"
        placeholder="Enter Password"
        style={{
          width: "300px",
          padding: "10px",
          display: "block",
          marginBottom: "10px"
        }}
      />

      <button>Login</button>
    </div>
  );
}

export default Login;  