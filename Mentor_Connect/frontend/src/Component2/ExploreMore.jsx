import React, { useState, useEffect } from "react";
import './ExploreMore.css';

const ExploreMore = () => {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMentors = async () => {
      setLoading(true);
      try {
        const response = await fetch("http://localhost:5000/api/mentor-objects");
        const data = await response.json();
        if (response.ok) {
          setMentors(data.mentorObjects.slice(0, 3)); // Display only 3 mentors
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
  }, []);

  return (
    <div className="explore-more-section">
      {/* Page Header */}
      <header className="page-header-section">
        <h1 className="page-title-text">Explore More</h1>
        <p className="introduction-text">
          Discover exciting opportunities, expert mentors, and topics to accelerate your personal and professional growth!
        </p>
      </header>

      

      {/* Featured Mentors Section */}
      <section className="explore-section">
        <h2 className="section-title-text">Top Mentors</h2>

        {loading && <p className="loading-message">Loading mentors...</p>}
        {error && <p className="error-message">{error}</p>}

        <div className="mentor-grid-wrapper">
          {mentors.length > 0 ? (
            mentors.map((mentor) => (
              <div key={mentor.personalDetails.email} className="mentor-card-wrapper">
                <div
                  className="mentor-card-background"
                  style={{ backgroundImage: `url(/src/assets/profile_bg.jpg)` }}
                >
                  <img
                    src={mentor.personalDetails.img_url || "/default-profile.png"}
                    alt={mentor.personalDetails.name || "Mentor"}
                    className="mentor-profile-image"
                  />
                </div>
                <h3>{mentor.personalDetails.name}</h3>
                <p className="mentor-experience-text">{mentor.expertiseDetails.expertise}</p>
                <p className="mentor-details-text">{mentor.expertiseDetails.experience} years of experience</p>
                <p className="mentor-details-text">
                  {mentor.expertiseDetails.skills.join(", ")}
                </p>
              </div>
            ))
          ) : (
            !loading && <p className="no-results-message">No mentors found.</p>
          )}
        </div>
      </section>

      
    </div>
  );
};

export default ExploreMore;