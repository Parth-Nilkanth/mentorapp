import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MentorInput.css";

const MentorInput = () => {
  const [interest, setInterest] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!interest.trim()) {
      alert("Please enter your area of interest.");
      return;
    }
    navigate("/mentor-recommendations", { state: { interest } });
  };

  return (
    <div className="mentor-wrapper">
      <div className="mentor-form wide-form">
        <h1>🔍 Find a Mentor</h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor="interest">Area of Interest:</label>
          <input
            type="text"
            id="interest"
            placeholder="e.g., Python, AWS, UI/UX..."
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            required
          />
          <button type="submit" disabled={!interest.trim()}>
            🚀 Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default MentorInput;
