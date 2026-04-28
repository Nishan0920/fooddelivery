import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const SignIn = () => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (eve) => {
    setCredentials({ ...credentials, [eve.target.name]: eve.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  console.log("Button clicked!"); 

  try {
    const response = await fetch("http://localhost:5000/api/SignIn", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    const result = await response.json();
    console.log("Server result:", result);

    if (result.success) { 
      localStorage.setItem("userEmail",credentials.email)
      localStorage.setItem("authToken",result.token)
      alert("Login successful");
      navigate("/");
    } else {
      alert("Invalid Credentials");
    }
  } catch (error) {
    console.error("Fetch Error:", error);
  }
};

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: "100vh", background: "#000" }}
    >
      <div
        className="p-5 shadow-lg"
        style={{
          width: "440px",
          background: "#111",
          color: "#fff",
          border: "1px solid #333",
          borderRadius: "15px",
        }}
      >
        <h3 className="text-center mb-4">Sign In</h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email address:</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password:</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <p>
              Don't have an account? <Link to={"/signup"}>SignUp</Link>
            </p>
          </div>

          <div className="d-flex gap-5">
            <button type="submit" className="btn btn-light w-50">
              SignIn
            </button>
            <Link to={"/"} className="btn btn-light w-50">
              Go Back
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignIn;
