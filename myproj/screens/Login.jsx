import React, { useState } from "react";
import { Navbar } from "react-bootstrap-v5";
import { Link,useNavigate } from "react-router-dom";

export default function Login() {
  const [details, setdetails] = useState({ email: "", password: "" });
  let navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:5001/api/loginuser", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: details.email,
        password: details.password,
      }),
    });
    const json = await response.json();
    console.log(json);
    if (!json.success) {
      alert("enter valid  details");
    }
    if(json.success){
      localStorage.setItem("userEmail",details.email);
      localStorage.setItem("authToken",json.authToken);
      console.log(localStorage.getItem("authtoken"));
      navigate("/");
    }
  };
  const onchange = (event) => {
    setdetails({ ...details, [event.target.name]: event.target.value });
  };
  return (
    <div style={{backgroundImage: 'url("https://images.pexels.com/photos/326278/pexels-photo-326278.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")', height: '100vh', backgroundSize: 'cover' }}>
       <div>
        <Navbar/>
        </div> 
      <div className="container" id="login"> 
      <button
          onClick={() => {navigate("/");}} 
          style={{
            position: "absolute",
            // top: "10px",
            // left: "10px",
            background: "transparent",
            border: "none",
            fontSize: "20px",
            fontWeight: "bold",
            color: "#ff0000", 
            cursor: "pointer",
            marginLeft:"50%"
           
          }}
          aria-label="Close"
        >
          ✖
        </button>
        <div id="log">Login</div>          
        <form onSubmit={handleSubmit}>
          <div className="mb-3" >
            <label htmlFor="exampleInputEmail1" className="form-label" style={{fontFamily:"Comic Sans MS, cursive",fontWeight:"600"}}>
              Email address
            </label>
            <input
              id="login1"
              type="email"
              className="form-control"
              name="email"
              value={details.email} 
              onChange={onchange}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleInputPassword1" className="form-label" style={{fontFamily:"Comic Sans MS, cursive",fontWeight:"600"}}>
              Password
            </label>
            <input
              id="login1"
              type="password"
              className="form-control"
              name="password"
              value={details.password}
              onChange={onchange}
            />
          </div>

          <button type="submit" className="m-3 btn btn-primary" style={{fontWeight:"600",marginTop:"20px",fontFamily:"Comic Sans MS, cursive",fontStyle:"oblique"}}>
            Submit
          </button>
          <Link to="/createuser" className="m-3 btn btn-danger" style={{fontWeight:"600",marginTop:"20px",fontFamily:"Comic Sans MS, cursive",fontStyle:"oblique"}}>
            I am a new User          </Link>
        </form>
      </div>
    </div>
  );
}
