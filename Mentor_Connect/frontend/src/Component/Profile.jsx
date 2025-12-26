import "bootstrap/dist/css/bootstrap.min.css";
import Username from "./Username";
import Email from "./Email";
import Profession from "./Profession";
import BtnUpdate from "./BtnUpdateProfile";


import PROFILE_PIC from "../assets/LOGIN.jpg";

function Profile() {
  return (
    <div className="container-fluid p-0">
      {/* Background Cover */}
      <div
        className="d-flex align-items-center justify-content-center text-white"
        style={{
          backgroundImage: `url(${COVER_IMAGE})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "300px",
          width: "100%",
        }}
      >
        <h2 className="text-light fw-bold">Profile</h2>
      </div>

      {/* Profile Picture & User Info */}
      <div className="container text-center mt-4">
        <div className="d-flex flex-column align-items-center">
          <img
            src={PROFILE_PIC}
            alt="User Profile"
            className="rounded-circle border border-white shadow-lg"
            style={{ width: "120px", height: "120px", objectFit: "cover" }} 
          />
          <Username />
          <Profession />
        </div>

        {/* Social Media & Actions */}
        <div className="d-flex justify-content-center gap-3 mt-3">
          <button className="btn btn-outline-primary btn-sm">
            <img src="/src/assets/linkedin-icon.png" alt="LinkedIn" width="20" />
          </button>
          <button className="btn btn-outline-danger btn-sm">
            <img src="/src/assets/instagram-icon.png" alt="Instagram" width="20" />
          </button>
          <button className="btn btn-outline-primary btn-sm">
            <img src="/src/assets/facebook-icon.png" alt="Facebook" width="20" />
          </button>
        </div>

        <div className="mt-3">
          <BtnUpdate />
          <BtnDelete />
        </div>
      </div>

      {/* User Details & Contact Info */}
      <div className="container mt-4">
        <div className="row g-4">
          {/* User Details */}
          <div className="col-md-4">
            <div className="card shadow-sm p-3 text-center">
              <h5 className="fw-bold">User Information</h5>
              <Email />
              <Profession />
            </div>
          </div>

          {/* Contact & Chat */}
          <div className="col-md-4">
            <div className="card shadow-sm p-3 text-center">
              <h5 className="fw-bold">Contact</h5>
              <button className="btn btn-outline-dark w-100 my-2">
                <img src="/src/assets/call-icon.png" alt="Call" width="20" className="me-2" />
                Contact
              </button>
              <button className="btn btn-outline-dark w-100 my-2">
                <img src="/src/assets/email-icon.png" alt="Email" width="20" className="me-2" />
                Email
              </button>
              <button className="btn btn-primary w-100 my-2">
                <img src="/src/assets/chat-icon.png" alt="Chat" width="20" className="me-2" />
                Chat Now
              </button>
              <div className="mt-3">⭐⭐⭐⭐⭐</div>
            </div>
          </div>

          {/* Skills Section */}
          <div className="col-md-4">
            <div className="card shadow-sm p-3 text-center">
              <h5 className="fw-bold">Skills</h5>
              <ul className="list-unstyled">
                <li>JavaScript</li>
                <li>React</li>
                <li>Node.js</li>
                <li>Python</li>
                <li>Machine Learning</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
