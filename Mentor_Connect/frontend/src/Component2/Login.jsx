import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css";
import Cover from "../Component/Cover";
import { useState, useSyncExternalStore } from "react";
import { useNavigate } from "react-router-dom";


function signroute(){
  window.location.href = '/signup'
}


function Login(){
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const logUser =  async(event) => {
    event.preventDefault();
    try{
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      }).then(res => res.json()).then(
        data => {
          if(data.success){
            localStorage.setItem("user", JSON.stringify(data.user)); // Store user data
            navigate('/main',)

          }
          else
              alert("Enter valid credentials")
        }
        
    ).catch(error => console.error('Error:', error));;
      // const data = await response.json();
      //alert(data.message)

      }catch(error){
        console.log(error)
      }

    
  };

  return (
    <div className="container-fluid vh-100 d-flex p-0">
      <Cover />

      <div className="col-md-6 d-flex flex-column justify-content-center align-items-center bg-light p-5">
        <div className="w-100" style={{ maxWidth: "500px" }}>
          <h3 className="fw-bold">Login</h3>
          <p className="text-muted">Welcome back! Please enter your details.</p>

          {/* Wrapping input fields inside a form */}
          <form onSubmit={logUser} method="POST">
            <div className="mb-3">
              <input
                type="email"
                name="email"
                className="form-control"
                id="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="form-check">
                <input className="form-check-input" type="checkbox" id="rememberMe" />
                <label className="form-check-label" htmlFor="rememberMe">
                  Remember me for 30 days
                </label>
              </div>
            </div>

            <button className="btn btn-dark w-100 mb-2" type="submit">
              Log in
            </button>

      
      <button className="btn btn-dark w-100 mb-2" onClick={signroute}>Sign Up</button>;  
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
