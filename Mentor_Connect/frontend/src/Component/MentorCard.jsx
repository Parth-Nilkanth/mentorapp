// import React from "react";
// import './style.css';

// const MentorCard = ({ mentor }) => {
//   return (
//     <div className="mentor-card">
      
//       <h3>{mentor.personalDetails.name || "Name not available"}</h3>
//       <p><strong>Email:</strong> {mentor.personalDetails.email || "Email not available"}</p>
//       <p><strong>Expertise:</strong> {mentor.personalDetails.expertise || "Expertise not available"}</p>
//       <p><strong>Experience:</strong> {mentor.expertiseDetails.experience ? `${mentor.expertiseDetails.experience} years` : "Experience not available"}</p>
//       <p>
//         <strong>Skills:</strong>{" "}
//         {Array.isArray(mentor.expertiseDetails.skills) ? mentor.expertiseDetails.skills.join(", ") : "Skills not available"}
//       </p>
//       <p>
//         <strong>LinkedIn:</strong>{" "}
//         {mentor.personalDetails.linkedin ? (
//           <a href={mentor.personalDetails.linkedin} target="_blank" rel="noopener noreferrer">
//             {mentor.personalDetails.linkedin}
//           </a>
//         ) : (
//           "LinkedIn not available"
//         )}
//       </p>
//     </div>
//   );
// };

// export default MentorCard;

import React from "react";
import "./style.css";
import backgroundImage from "../assets/profile_bg.jpg";

const MentorCard = ({ mentor }) => {
  return (
    <div className="mentor-card">
      <div
        className="card-header-bg"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <img
          src={mentor.personalDetails?.img_url || "/default-profile.png"}
          alt={mentor.personalDetails?.name || "Mentor"}
          className="profile-img"
        />
      </div>

      <div className="card-body">
        <h3>{mentor.personalDetails?.name || "Name not available"}</h3>
        <p><strong>Email:</strong> {mentor.personalDetails?.email || "Not available"}</p>
        <p><strong>Expertise:</strong> {mentor.expertiseDetails?.expertise || "Not available"}</p>
        <p>
          <strong>Experience:</strong>{" "}
          {mentor.expertiseDetails?.experience
            ? `${mentor.expertiseDetails.experience} years`
            : "Not available"}
        </p>
        <p>
          <strong>Skills:</strong>{" "}
          {Array.isArray(mentor.expertiseDetails?.skills)
            ? mentor.expertiseDetails.skills.join(", ")
            : "Not available"}
        </p>
        <p>
          <strong>LinkedIn:</strong>{" "}
          {mentor.personalDetails?.linkedin ? (
            <a
              href={mentor.personalDetails.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="linkedin-link"
            >
              {mentor.personalDetails.linkedin}
            </a>
          ) : (
            "Not available"
          )}
        </p>
        <button className="card-connect-btn">Connect</button>
      </div>
    </div>
  );
};

export default MentorCard;
