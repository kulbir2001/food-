import React from "react";
import Home from "../screens/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../screens/Login";
import "../node_modules/bootstrap-dark-5/dist/css/bootstrap-dark.min.css";
import Signup from "../screens/Signup";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Cartprovider } from "../components/Contextreducer";
import Myorders from "../screens/Myorders";

export default function App() {
  return (
    
    <Cartprovider>
      <Router>
        <div>
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route exact path="/login" element={<Login />} />
            <Route exact path="/createuser" element={<Signup />} />
            <Route exact path="/myOrder" element={<Myorders />} />
            
          </Routes>
        </div>
      </Router>
    </Cartprovider>
  );
}
