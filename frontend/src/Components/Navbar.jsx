import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate()
  const handlelogout = ()=>{
    localStorage.removeItem("authToken");
    localStorage.removeItem("userEmail");
    navigate("/signin");
  }
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light bg-light ">
        <div className="container-fluid mx-4">
          <Link to={"/"} className="navbar-brand">
            YummyRunner
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div className="navbar-nav mx-5 fs-6">
              <Link to={"/"} className="nav-link active" aria-current="page">
                Home
              </Link>
             
          </div>
          </div>
        

          <div className="d-flex ms-auto">
            {!localStorage.getItem("authToken") ? (
              <div className="d-flex">
                <Link to={"/signin"} className="nav-link">
                  SignIn
                </Link>
                <Link to={"/signup"} className="nav-link">
                  SingUp
                </Link>
              </div>
            ) : (
              <div className="d-flex gap-3 ">
                <Link to={"/mycart"} className="nav-link "> MyCart</Link>
                <button className="btn" style={{color:"red"}} onClick={handlelogout}>LogOut</button>

              
              </div>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
