import React, { useState } from 'react';
import axios from 'axios';
import './meet_style.css'; // Make sure to import your CSS

const MeetingForm = ({ fetchMeetings }) => {
    const [formData, setFormData] = useState({
        user_email: '',
        mentor_email: '',
        meeting_date: '',
        meeting_time: '',
    });

    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const minDate = tomorrow.toISOString().split('T')[0];

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/meetings', formData);
            fetchMeetings();
        } catch (error) {
            alert("Cannot schedule meeting");
        }
    };

    return (
        <form className="meeting-form" onSubmit={handleSubmit}>
            <h2>Schedule a Meeting</h2>

            <input
                type="email"
                placeholder="User Email"
                value={formData.user_email}
                onChange={(e) => setFormData({ ...formData, user_email: e.target.value })}
                required
            />
            <input
                type="email"
                placeholder="Mentor Email"
                value={formData.mentor_email}
                onChange={(e) => setFormData({ ...formData, mentor_email: e.target.value })}
                required
            />
            <input
                type="date"
                min={minDate}
                value={formData.meeting_date}
                onChange={(e) => setFormData({ ...formData, meeting_date: e.target.value })}
                required
            />
            <input
                type="time"
                min="08:00"
                max="20:00"
                value={formData.meeting_time}
                onChange={(e) => setFormData({ ...formData, meeting_time: e.target.value })}
                required
            />
            <button type="submit">Schedule Meeting</button>
        </form>
    );
};

export default MeetingForm;
