import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Carousel from "react-bootstrap/Carousel";
import Dropdown from "react-bootstrap/Dropdown"; 
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Navigation handlers
function routelogin() {
  window.location.href = "/login";
}
function signlogin() {
  window.location.href = "/signup";
}
function mentorLogin() {
  window.location.href = "/mlogin";
}
function mentorSignUp() {
  window.location.href = "/msignup";
}

const Homepage = () => {
  const slides = [
    {
      image: "/src/assets/image1.jpg",
      title: "Instant Career Guidance",
      text: "Connect instantly with top career experts. Get personalized, actionable advice.",
    },
    {
      image: "/src/assets/image2.jpg",
      title: "Get Expert Resume Reviews",
      text: "Improve your resume with feedback directly from industry professionals.",
    },
    {
      image: "/src/assets/image3.jpg",
      title: "Mock Interviews",
      text: "Practice with seasoned mentors to boost your confidence and interview skills.",
    },
  ];

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-light bg-white p-3 border-bottom shadow-sm">
        <div className="container-fluid d-flex justify-content-between align-items-center">
          {/* Logo */}
          <div className="d-flex align-items-center">
            <img
              src="/src/assets/logo.jpg"
              alt="MentorConnect Logo"
              className="rounded-circle"
              style={{ width: "50px", height: "50px", marginRight: "10px" }}
            />
            <span className="navbar-brand fw-bold fs-4">MentorConnect</span>
          </div>

          {/* React-Bootstrap Dropdowns */}
          <div className="d-flex gap-3">
            <Dropdown>
              <Dropdown.Toggle variant="dark" id="dropdown-mentor">
                Mentor
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item onClick={mentorLogin}>Login</Dropdown.Item>
                <Dropdown.Item onClick={mentorSignUp}>Signup</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>

            <Dropdown>
              <Dropdown.Toggle variant="outline-dark" id="dropdown-user">
                User
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item onClick={routelogin}>Login</Dropdown.Item>
                <Dropdown.Item onClick={signlogin}>Signup</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </div>
      </nav>

      {/* Carousel */}
      <Carousel interval={3000} pause={false}>
        {slides.map((slide, index) => (
          <Carousel.Item key={index}>
            <div
              className="d-flex align-items-center justify-content-center text-center"
              style={{
                height: "600px",
                backgroundImage: `url('${slide.image}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div
                className="text-white bg-dark bg-opacity-75 p-4 rounded"
                style={{ maxWidth: "600px" }}
              >
                <h1 className="fw-bold mb-3">{slide.title}</h1>
                <p className="lead">{slide.text}</p>
              </div>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
};

export default Homepage;
