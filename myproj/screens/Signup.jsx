import React,{useState} from "react";
import { Navbar } from "react-bootstrap-v5";
import { Link, useNavigate } from "react-router-dom";


export default function Signup() {
  const navigate = useNavigate();

  const [details, setdetails] = useState({name:"",email:"",password:"",geolocation:""});

  const handleSubmit=async(e)=>{
    e.preventDefault();
    const response = await fetch('http://localhost:5001/api/createuser',{
      method:'POST',
      headers:{
        'Content-Type': 'application/json',
      },
      body:JSON.stringify({name:details.name,email:details.email,password:details.password,location:details.geolocation})
    });
    const json = await response.json()  ;
    console.log(json);
    if(!json.success){
      alert("enter valid  details");
    }

  };
  const onchange=(event)=>{
    setdetails({...details,[event.target.name]:event.target.value})
  }
  return (
    <div style={{backgroundImage: 'url("https://img.freepik.com/free-photo/top-view-baked-potatoes-with-minced-meat-greens-inside-plate-dark-blue-desk_140725-49961.jpg?t=st=1734086713~exp=1734090313~hmac=1fa8440a8fd7c320f77e0525e3265a20ff7cc8ad601863ed42f52eaec134abac&w=900")', height: '100vh', backgroundSize: 'cover' }}>
    <div><Navbar/></div>
    <div className="container" id="signup" >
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
    <div id="sign">Signup</div>
      <form onSubmit={handleSubmit}>
      <div className="mb-3">
          <label htmlFor="name" className="form-label" style={{fontFamily:"Comic Sans MS, cursive",fontWeight:"600"}}>
            Name
          </label>
          <input
            id="signup1"
            type="text"
            className="form-control"
            name="name"
            value={details.name}
            onChange={onchange}
            />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label" style={{fontFamily:"Comic Sans MS, cursive",fontWeight:"600"}}>
            Email address
          </label>
          <input
             id="signup1"
            type="email"
            className="form-control"
            name="email"
            value={details.email}
            onChange={onchange}

          />

        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label"  style={{fontFamily:"Comic Sans MS, cursive",fontWeight:"600"}}>
            Password
          </label>
          <input
            id="signup1"
            type="password"
            className="form-control"
            name="password"
            value={details.password}
            onChange={onchange}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label" style={{fontFamily:"Comic Sans MS, cursive",fontWeight:"600"}}>
            Address

          </label>
          <input
            id="signup1"
            type="text"
            className="form-control"
            name="geolocation"
            value={details.geolocation}
            onChange={onchange}
          />
        </div>

        <button type="submit" className="m-3 btn btn-primary" style={{fontWeight:"600",marginTop:"20px",fontFamily:"Comic Sans MS, cursive",fontStyle:"oblique"}}>
          Submit
        </button>
        <Link to="/login" className='m-3 btn btn-danger' style={{fontWeight:"600",marginTop:"20px",fontFamily:"Comic Sans MS, cursive",fontStyle:"oblique"}}>
        Already have an account</Link>
        

      </form>
    </div>
    </div>
  );
}

