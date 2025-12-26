import { Link, useNavigate } from "react-router-dom";
import "../styles/style.css";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    alert("You have been logged out.");
    navigate("/login");
  };

  return (
    <nav className="component-navbar">
      <h2>
        <Link to="/">Mentor Connect</Link>
      </h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/m-input">Find Mentors</Link>
        <Link to="/ExploreMore">Explore</Link>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;