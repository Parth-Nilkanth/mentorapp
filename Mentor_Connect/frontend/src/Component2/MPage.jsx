import React from "react";
import "../Component2/MPage.css"; //  import MPage.css

function MPage() {
  const storedMentor = localStorage.getItem("mentor");
  const mentor = storedMentor ? JSON.parse(storedMentor) : null;

  if (!mentor) {
    return (
      <div className="mentor-page-wrapper">
        <p className="no-mentor-msg">No mentor data found</p>
      </div>
    );
  }

  return (
    <div className="mentor-page-wrapper"> {/* background wrapper */}
      <div className="mentor-card">
        <div className="mentor-header">
          <img
            className="mentor-photo"
            src={mentor.img_url || "https://via.placeholder.com/150"}
            alt={mentor.name}
          />
          <div className="mentor-basic-info">
            <h1>{mentor.name}</h1>
            <p>{mentor.email}</p>
          </div>
        </div>

        <div className="mentor-section">
          <h2>Skills</h2>
          <ul className="skills">
            {(Array.isArray(mentor.skills)
              ? mentor.skills
              : mentor.skills?.split(",") || []
            ).map((skill, index) => (
              <li key={index}>{skill.trim()}</li>
            ))}
          </ul>
        </div>

        <div className="mentor-section">
          <h2>Expertise</h2>
          <p>{mentor.expertise}</p>
        </div>

        <div className="mentor-section">
          <h2>Experience</h2>
          <p>{mentor.experience} years</p>
        </div>

        <div className="mentor-section" style={{ textAlign: "center" }}>
          <button className="connect-btn">1:1 Call</button>
        </div>
      </div>
    </div>
  );
}

export default MPage;
