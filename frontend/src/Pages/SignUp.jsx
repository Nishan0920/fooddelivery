import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const SignUp = () => {
  const [credentials, setCredentials] = useState({
    name: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const handleSubmit = async (e)=>{
     e.preventDefault();
      const response = await fetch("http://localhost:5000/api/SignUp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: credentials.name,
          email: credentials.email,
          password: credentials.password,
        }),
      });
      const result = await response.json();
      console.log(result)
      if (!result.success) {
        alert("Invalid credentials");
       
      } else {
         alert("User Created Sucessfully");
        navigate("/signin");
      }
  }
  const handleChange =(eve)=>{
     setCredentials({...credentials,[eve.target.name]:eve.target.value})
  }

  return (
    <>
      <div
        className="d-flex justify-content-center align-items-center"
        style={{
          height: "100vh",
        
        }}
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
          <h3 className="text-center mb-4">Sign Up</h3>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label  className="form-label">Name:</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your name"
                name="name"
                value={credentials.name}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email address:</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email"
                name="email"
                value={credentials.email}
                onChange={handleChange}
              />
              <div className="form-text text-light">
                We'll never share your email.
              </div>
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
              />
            </div>

            <div className="mb-3 form-check">
              <p>
                Already have an account? <Link to={"/signin"}>SignIn</Link>
              </p>
            </div>

            <div className="d-flex gap-5">
              <button type="submit" className="btn btn-light w-50">
                SignUp
              </button>
              <Link to={"/"} type="button" className="btn btn-light w-50">
                Go Back
              </Link>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default SignUp;
