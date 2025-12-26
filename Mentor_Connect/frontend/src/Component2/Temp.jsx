import React, { useState, useEffect } from 'react';

function Temp() {
    const [response, setResponse] = useState(null);

    useEffect(() => {
        // Fetch the data when the component is mounted
        fetch("http://localhost:5000/api/mentor-objects")
            .then((res) => res.json()) // Assuming the API returns JSON
            .then((data) => setResponse(data))
            .catch((error) => console.error('Error fetching data:', error));
    }, []); // Empty dependency array means this runs once, after initial render

    return (
        <div>
            <h1>{response ? JSON.stringify(response) : 'Loading...'}</h1>
        </div>
    );
}

export default Temp;
