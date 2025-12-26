import "bootstrap/dist/css/bootstrap.min.css";
import "../App.css"; 
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const MLogin = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const logUser = async (event) => {
        event.preventDefault();
        try {
            const response = await fetch("http://localhost:5000/mlogin", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });
            const data = await response.json();
            if (data.success) {
                localStorage.setItem("mentor", JSON.stringify(data.mentor)); 
                navigate('/mentorpage');
            } else {
                alert("Enter valid credentials of mentor");
            }
        } catch (error) {
            console.log(error);
        }
    };

    const signroute = () => {
        navigate('/msignup'); 
    };

    return (
        <div className="container-fluid vh-100 d-flex">
            {/* Left Side - Smaller Login Form Centered */}
            <div className="col-md-6 d-flex justify-content-center align-items-center">
                <div style={{ width: '70%' }}>
                    <h3 className="fw-bold text-center">Mentor Login</h3>
                    <p className="text-muted text-center">Welcome back! Please enter your details.</p>
                    <form onSubmit={logUser}>
                        <div className="mb-3">
                            <input
                                type="email"
                                name="email"
                                className="form-control shadow-sm rounded"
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
                                className="form-control shadow-sm rounded"
                                placeholder="Password"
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
                            <a href="#" className="text-decoration-none">Forgot Password?</a>
                        </div>
                        <button className="btn btn-dark w-100 mb-2" type="submit">Log in</button>
                        <button className="btn btn-dark w-100" type="button" onClick={signroute}>Sign Up</button>
                    </form>
                </div>
            </div>

            {/* Right Side - Background Image */}
            <div className="col-md-6 d-flex justify-content-center align-items-center" style={{ backgroundImage: 'url("/src/assets/image.png")', backgroundSize: 'cover', backgroundPosition: 'center' }}>
            </div>
        </div>
    );
};

export default MLogin;
