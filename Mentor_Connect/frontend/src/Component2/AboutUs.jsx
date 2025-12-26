import React from "react";
import { FaLinkedin, FaTwitter, FaInstagram, FaEnvelope, FaPhone } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

const AboutUs = () => {
  return (
    <div className="bg-dark text-white">
      
      <section 
        className="text-center py-5 position-relative" 
        style={{
          backgroundImage: "url('/src/assets/image2.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white"
        }}
      >
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundColor: "rgba(0, 0, 0, 0.6)" }}></div>
        <div className="position-relative">
          <h1 className="display-3 fw-bold">About Us</h1>
          <p className="lead">Empowering connections and innovation through technology.</p>
        </div>
      </section>

     
      <section className="container my-5">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h2 className="fw-bold">Mentor Connect</h2>
            <p className="lead">
              Mentor Connect is a web platform that matches mentees with mentors using NLP and ML-based resume analysis. It facilitates mentorship through chat, video calls, and session scheduling. The goal is to create meaningful professional connections and knowledge-sharing opportunities.
            </p>
          </div>
          <div className="col-md-6 text-center">
            <img 
              src="/src/assets/image4.jpg" 
              alt="Company Vision" 
              className="img-fluid rounded" 
              style={{ width: "90%" }} 
            />
          </div>
        </div>
      </section>

      <section className="container my-5">
        <h2 className="text-center fw-bold">Meet Our Team</h2>
        <div className="row text-center justify-content-center">
          <div className="col-md-2">
            <img 
              src="/src/assets/profile1.jpg" 
              alt="Team Member" 
              className="rounded-circle mb-3" 
              style={{ width: "100px", height: "100px" }} 
            />
            <h5>Swati Sanap</h5>
            <p className="text-muted">CEO & Founder</p>
          </div>
          <div className="col-md-2">
            <img 
              src="/src/assets/profile2.jpg" 
              alt="Team Member" 
              className="rounded-circle mb-3" 
              style={{ width: "100px", height: "100px" }} 
            />
            <h5>Parth Nilkanth</h5>
            <p className="text-muted">CTO</p>
          </div>
          <div className="col-md-2">
            <img 
              src="/src/assets/profile3.avif" 
              alt="Team Member" 
              className="rounded-circle mb-3" 
              style={{ width: "100px", height: "100px" }} 
            />
            <h5>Aliza Sutar</h5>
            <p className="text-muted">Head of Marketing</p>
          </div>
          <div className="col-md-2">
            <img 
              src="/src/assets/profile4.avif" 
              alt="Team Member" 
              className="rounded-circle mb-3" 
              style={{ width: "100px", height: "100px" }} 
            />
            <h5>Akanksha Ambe</h5>
            <p className="text-muted">Lead Developer</p>
          </div>
          <div className="col-md-2">
            <img 
              src="/src/assets/profile5.jpg" 
              alt="Team Member" 
              className="rounded-circle mb-3" 
              style={{ width: "100px", height: "100px" }} 
            />
            <h5>Ishwari Patil</h5>
            <p className="text-muted">UX Designer</p>
          </div>
        </div>
      </section>

      
      <footer className="bg-black text-white text-center py-4">
        <div className="container">
          <h4>Contact Us</h4>
          <p><FaPhone className="me-2" /> +91 890989923</p>
          <p><FaEnvelope className="me-2" /> mentorconnect@gmail.com</p>
          <p>548 Market St PMB 30073, Kolhapur, CA</p>

         
          <div className="d-flex justify-content-center gap-3 mt-3">
            <a href="#" className="text-white fs-3"><FaLinkedin /></a>
            <a href="#" className="text-white fs-3"><FaTwitter /></a>
            <a href="#" className="text-white fs-3"><FaInstagram /></a>
          </div>

          <p className="text-secondary mt-3">©2025 Mentor Connect</p>
        </div>
      </footer>
    </div>
  );
};

export default AboutUs;
