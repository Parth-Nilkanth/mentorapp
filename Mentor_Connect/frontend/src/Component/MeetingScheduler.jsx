import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MeetingForm from './MeetingForm';
import './meet_style.css';

const MeetingScheduler = () => {
    const [meetings, setMeetings] = useState([]);

    const fetchMeetings = async () => {
        const response = await axios.get('http://localhost:5000/meetings');
        setMeetings(response.data);
    };

    useEffect(() => {
        fetchMeetings();
    }, []);

    const handleDelete = async (id) => {
        await axios.delete(`http://localhost:5000/meetings/${id}`);
        fetchMeetings();
    };

    return (
        <div className="scheduler-container">
            <h1>Meeting Scheduler</h1>
            <MeetingForm fetchMeetings={fetchMeetings} />

            <div className="meeting-list">
                <h2>Scheduled Meetings</h2>
                {meetings.length === 0 ? (
                    <p>No meetings scheduled.</p>
                ) : (
                    <ul>
                        {meetings.map((meeting) => (
                            <li key={meeting.meeting_id} className="meeting-item">
                                <div>
                                    <strong>{meeting.meeting_date}</strong> at {meeting.meeting_time}<br />
                                    User: {meeting.user_email} <br />
                                    Mentor: {meeting.mentor_email}
                                </div>
                                <button onClick={() => handleDelete(meeting.meeting_id)}>Delete</button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default MeetingScheduler;
