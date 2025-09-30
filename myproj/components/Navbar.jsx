import React, { useState } from "react";
import { Nav } from "react-bootstrap-v5";
import { Button } from "react-bootstrap-v5";
import { Link,useNavigate } from "react-router-dom";
import Badge from "react-bootstrap/Badge";
import Cart from "../screens/Cart";
import Modal from "../src/Modal";
import { useCart } from "./Contextreducer";

export default function MyNavbar() {
  const [cartView,setCartView] = useState(false);
  let data = useCart();
  const navigate = useNavigate();
  const handleLogout=()=>{
    localStorage.removeItem('authToken');
    navigate('/login');
  }
  return (
    <div>
      <Nav
        className="navbar navbar-expand-lg navbar-light"
        id="navv"
        // style={{backgroundColor:'coral'}}
      >
        <div className="container-fluid ">
          <Link className="navbar-brand " id="navbar" to="/">
            Foodx
          </Link>
          <Button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </Button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2">
              <li className="nav-item">
                <Link
                  className="nav-link active fs-5"
                  aria-current="page"
                  to="/"
                  style={{fontWeight:"600",marginTop:"20px",fontFamily:"Comic Sans MS, cursive",fontStyle:"oblique"}}
                >
                  Home
                </Link>
              </li>
              {localStorage.getItem("authToken") ? (
                <li className="nav-item">                  <Link
                    className="nav-link active fs-5"
                    aria-current="page"
                    to="/myOrder"
                    style={{fontWeight:"600",marginTop:"20px",fontFamily:"Comic Sans MS, cursive",fontStyle:"oblique"}}
                  >
                    MyOrders
                  </Link>
                </li>
              ) : (
                ""
              )}
            </ul>
            {!localStorage.getItem("authToken") ? (
              <div className="d-flex">
                <Link className="btn bg-white text-black mx-1" to="/login" style={{fontWeight:"600",marginTop:"20px",fontFamily:"Comic Sans MS, cursive",fontStyle:"oblique"}}>
                  Login
                </Link>

                <Link className="btn bg-white text-black mx-1" to="/createuser" style={{fontWeight:"600",marginTop:"20px",fontFamily:"Comic Sans MS, cursive",fontStyle:"oblique"}}>
                  Signup
                </Link>
              </div>
            ) : (
              <div>
                <div className="btn bg-white text-black mx-2 " onClick={()=>{setCartView(true)}} style={{fontWeight:"600",marginTop:"20px",fontFamily:"Comic Sans MS, cursive",fontStyle:"oblique"}}>My Cart {""}
                  <Badge pill bg="danger"> {data.length}</Badge>
                </div>
                {cartView?<Modal onClose={()=>setCartView(false)}><Cart/></Modal>:null}
                <div className="btn bg-white text-danger mx-2 " onClick={handleLogout} style={{fontWeight:"600",marginTop:"20px",fontFamily:"Comic Sans MS, cursive",fontStyle:"oblique"}}>Logout</div>
              </div>
            )}
          </div>
        </div>
      </Nav>
    </div>
  );
}
