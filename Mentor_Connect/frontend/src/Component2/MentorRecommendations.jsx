// import React, { useState, useEffect } from "react";
// import { useLocation } from "react-router-dom"; // To access the passed state

// const MentorRecommendations = () => {
//   const [mentors, setMentors] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const location = useLocation(); // Get the interest passed from MentorInput
//   const { interest } = location.state || {}; // Safely access interest

//   useEffect(() => {
//     if (!interest) {
//       setError("No area of interest provided. Please go back and enter one.");
//       return;
//     }

//     const fetchMentors = async () => {
//       setLoading(true);
//       try {
//         const response = await fetch(
//           `http://localhost:5000/api/mentors?interest=${encodeURIComponent(
//             interest
//           )}`
//         );
//         const data = await response.json();
//         if (response.ok) {
//           setMentors(data.mentors);
//         } else {
//           setError(data.error || "Something went wrong.");
//         }
//       } catch (err) {
//         setError("Failed to fetch mentors. Please try again later.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchMentors();
//   }, [interest]);

//   return (
//     <div className="mentor-recommendations">
//       <h1>Mentor Recommendations for "{interest}"</h1>
//       {loading && <p>Loading...</p>}
//       {error && <p className="error">{error}</p>}
//       <div className="mentor-list">
//         {mentors.length > 0 ? (
//           mentors.map((mentor, index) => (
//             <div key={index} className="mentor-card">
//               <h3>{mentor.name}</h3>
//               <p><strong>Email:</strong> {mentor.email}</p>
//               <p><strong>Expertise:</strong> {mentor.expertise}</p>
//               <p><strong>Experience:</strong> {mentor.experience} years</p>
//               <p><strong>Skills:</strong> {mentor.skills.join(", ")}</p>
//               <p>
//                 <strong>LinkedIn:</strong>{" "}
//                 <a href={mentor.linkedin} target="_blank" rel="noopener noreferrer">
//                   {mentor.linkedin}
//                 </a>
//               </p>
//             </div>
//           ))
//         ) : (
//           !loading && <p>No mentors found.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default MentorRecommendations;


import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./Card.css"; // Make sure the styles are defined here
import backgroundImage from "../assets/profile_bg.jpg"; // Corrected relative import

const MentorRecommendations = () => {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const location = useLocation();
  const { interest } = location.state || {};

  useEffect(() => {
    if (!interest) {
      setError("No area of interest provided. Please go back and enter one.");
      return;
    }

    const fetchMentors = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `http://localhost:5000/api/mentors?interest=${encodeURIComponent(interest)}`
        );
        const data = await response.json();
        if (response.ok) {
          setMentors(data.mentors);
        } else {
          setError(data.error || "Something went wrong.");
        }
      } catch (err) {
        setError("Failed to fetch mentors. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchMentors();
  }, [interest]);

  return (
    <div className="mentor-recommendations-wrapper">
      <h2 className="mentor-title">Mentor Recommendations for "{interest}"</h2>

      {loading && <p className="loading-text">Loading...</p>}
      {error && <p className="error-text">{error}</p>}

      <div className="mentor-cards-container">
        {mentors.length > 0 ? (
          mentors.map((mentor, index) => (
            <div key={index} className="mentor-card">
              <div
                className="card-header-bg"
                style={{ backgroundImage: `url(${backgroundImage})` }}
              >
                <img
                  src={mentor.img_url || "/default-profile.png"}
                  alt={mentor.name || "Mentor"}
                  className="profile-img"
                />
              </div>

              <div className="card-body card-body-content text-center">
                <h4 className="card-title">{mentor.name}</h4>
                <p><strong>Email:</strong> {mentor.email || "Not available"}</p>
                <p><strong>Expertise:</strong> {mentor.expertise || "Not available"}</p>
                <p><strong>Experience:</strong> {mentor.experience ? `${mentor.experience} years` : "Not available"}</p>
                <p><strong>Skills:</strong> {Array.isArray(mentor.skills) ? mentor.skills.join(", ") : "Not available"}</p>
                <p>
                  <strong>LinkedIn:</strong>{" "}
                  {mentor.linkedin ? (
                    <a
                      href={mentor.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {mentor.linkedin}
                    </a>
                  ) : (
                    "Not available"
                  )}
                </p>
                <button className="card-connect-btn mt-3">Connect</button>
              </div>
            </div>
          ))
        ) : (
          !loading && <p className="no-results-text">No mentors found.</p>
        )}
      </div>
    </div>
  );
};

export default MentorRecommendations;
