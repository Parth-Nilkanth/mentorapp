import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";
import Cover from "../Component/Cover";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [dob,setDob] =useState("");
  const [profession, setProfession] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signUser = async(event)=>
  {
    event.preventDefault();
   
    try{
      
      const response = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password, profession, dob }),

      }).then(res => res.json()).then(
        
        data => {
          if(data.success)
              navigate('/login')
          else
              alert("Email exists please try logging in!")

        }
        
    ).catch(error => console.error('Error:', error));;

    
    }catch(err)
      {
      console.log(err)
    }

  };

  return (
    <div className="container-fluid vh-100 d-flex p-0">
      <Cover />

      <div className="col-md-6 d-flex flex-column justify-content-center align-items-center bg-light p-5">
        <div className="w-100" style={{ maxWidth: "500px" }}>
          <h3 className="fw-bold">Sign Up</h3>
          <p className="text-muted">Join us today! Create your account.</p>

    <form onSubmit={signUser} method="POST">
      
      <div className="mb-3">
        <input type="text" id="name" name="name"
          value={name}
        className="form-control" placeholder="Username" 
        onChange={(e) => setName(e.target.value)}/>
      </div>
      

      <div className="mb-3">
        <input id="email" name="email" type="email" 
        
        className="form-control" placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}required />
      </div>



      <div className="mb-3">
        <input id="password" name="password" type="password"
          value={password}
        className="form-control" placeholder="Password" 
        
        onChange={(e) => setPassword(e.target.value)} />
      </div>


    <div className="mb-3">
        <input id="profession" name="profession" type="text"
          value={profession}
        className="form-control" placeholder="Profession" 
        onChange={(e) => setProfession(e.target.value)}
        />
      </div>

      <div className="mb-3">
        
        <input id="dob" name="dob" type="date"
          value={dob}
        className="form-control"
        onChange={(e) => setDob(e.target.value)}  />
      </div>



  <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="form-check">
          <input className="form-check-input" type="checkbox" id="rememberMe" />
          <label className="form-check-label" htmlFor="rememberMe">
            Remember me for 30 days
          </label>
        </div>
      </div>
    
      <button className="btn btn-dark w-100 mb-2" type="submit">Sign Up</button>;  
      </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
