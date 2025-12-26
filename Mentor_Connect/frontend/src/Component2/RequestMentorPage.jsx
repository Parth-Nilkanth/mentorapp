import React, { useState } from "react";
import "../Component2/MPage.css"; // Reuse existing styles

function RequestMentorPage() {
  const storedMentor = localStorage.getItem("mentor");
  const mentor = storedMentor ? JSON.parse(storedMentor) : null;

  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleRequest = (e) => {
    e.preventDefault();

    // You could send this data to a backend or save it elsewhere
    console.log("Request sent to:", mentor.name);
    console.log("Message:", message);

    // Simulate successful submission
    setSubmitted(true);
  };

  if (!mentor) {
    return <p className="no-mentor-msg">No mentor data found</p>;
  }

  return (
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
        <h2>Send a Request</h2>
        {submitted ? (
          <p style={{ color: "#4caf50" }}>
            ✅ Your request has been sent successfully!
          </p>
        ) : (
          <form onSubmit={handleRequest}>
            <div style={{ marginBottom: "10px" }}>
              <textarea
                style={{
                  width: "100%",
                  minHeight: "100px",
                  borderRadius: "8px",
                  padding: "10px",
                  border: "1px solid #ccc",
                  fontFamily: "Arial",
                  fontSize: "14px",
                }}
                placeholder="Write a message or request to the mentor..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="connect-btn">
              Send Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default RequestMentorPage;
