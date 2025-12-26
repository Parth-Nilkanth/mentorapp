// import React, { useState, useEffect } from "react";
// import MentorCard from './MentorCard';
// import './style.css';

// function Maincover() {
//     const [mentors, setMentors] = useState([]); // Initialize mentors as an empty array
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");

//     // Fetch mentors from backend API
//     useEffect(() => {
//         const fetchMentors = async () => {
//             try {
//                 const response = await fetch("http://localhost:5000/api/mentor-objects");
//                 const data = await response.json();
//                 if (response.ok) {
//                     setMentors(data.mentorObjects); // Ensure the API returns an array of mentors
//                     console.log(data.mentorObjects)
//                 } else {
//                     setError(data.error || "Failed to fetch mentors.");
//                 }
//             } catch (err) {
//                 setError("Error fetching data. Please try again.");
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchMentors();
//     }, []);

//     return (
//         <>
//             <div className="row">
//                 <div className="col-sm-3">
//                     <h1>Search for a mentor</h1>
//                 </div>
//                 <a href="/m-input">Search for a Mentor</a>
//             </div>

//             {loading ? (
//                 <p>Loading...</p>
//             ) : error ? (
//                 <p className="error">{error}</p>
//             ) : (
//                 <div className="mentor-grid" style={{ marginLeft: "20px" }}>
//                     {/* Dynamically render MentorCards */}
//                     {mentors.map((mentor) => (
//                         <div key={mentor.id} className="col-sm-3">
//                             <MentorCard mentor={mentor} />
//                         </div>
//                     ))}
//                 </div>
//             )}
 
//         </>
//     );
// }

// export default Maincover;

// import React, { useState, useEffect } from "react";
// import MentorCard from './MentorCard';
// import './style.css';

// function Maincover() {
//   const [mentors, setMentors] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [searchTerm, setSearchTerm] = useState("");

//   useEffect(() => {
//     const fetchMentors = async () => {
//       try {
//         const response = await fetch("http://localhost:5000/api/mentor-objects");
//         const data = await response.json();
//         if (response.ok) {
//           setMentors(data.mentorObjects || []);
//         } else {
//           setError(data.error || "Failed to fetch mentors.");
//         }
//       } catch (err) {
//         setError("Error fetching data. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchMentors();
//   }, []);

//   const filteredMentors = mentors.filter((mentor) => {
//     const name = mentor?.name || "";
//     const skills = Array.isArray(mentor.skills) ? mentor.skills : [];
//     return (
//       name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       skills.some(skill =>
//         skill.toLowerCase().includes(searchTerm.toLowerCase())
//       )
//     );
//   });

//   return (
//     <>
//       {/* Navbar */}
//       <nav style={{
//         backgroundColor: "#4E342E",
//         color: "#fff",
//         padding: "15px 40px",
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         fontFamily: "Segoe UI, sans-serif",
//         boxShadow: "0px 2px 8px rgba(0,0,0,0.2)"
//       }}>
//         <div style={{ fontSize: "26px", fontWeight: "bold" }}>Mentor Connect</div>
//         <div style={{ display: "flex", gap: "30px" }}>
//           <a href="/" style={{ color: "#fff", textDecoration: "none", fontSize: "16px" }}>Home</a>
//           <a href="/m-input" style={{ color: "#fff", textDecoration: "none", fontSize: "16px" }}>Find Mentors</a>
//           <a href="/explore" style={{ color: "#fff", textDecoration: "none", fontSize: "16px" }}>Explore</a>
//         </div>
//       </nav>

//       {/* Header & Search Section */}
//       <div style={{
//         background: "linear-gradient(to right, #f3e5f5, #ede7f6)",
//         padding: "60px 20px",
//         textAlign: "center",
//         fontFamily: "Segoe UI, sans-serif",
//         minHeight: "40vh"
//       }}>
//         <h1 style={{ color: "#4E342E", fontSize: "38px", marginBottom: "10px" }}>
//           🔍 Find Your Ideal Mentor
//         </h1>
//         <p style={{ color: "#6D4C41", fontSize: "18px", marginBottom: "30px" }}>
//           Here's the list of mentors available for You.
//         </p>
//         {/* <input
//           type="text"
//           placeholder="Try searching 'React', 'UI/UX', or a name..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           style={{
//             width: "50%",
//             maxWidth: "500px",
//             padding: "14px 20px",
//             fontSize: "16px",
//             borderRadius: "8px",
//             border: "1.5px solid #B39DDB",
//             outlineColor: "#7E57C2",
//             boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
//           }}
//         /> */}
//         <div style={{ marginTop: "15px" }}>
//           <a href="/m-input" style={{ color: "#5E35B1", textDecoration: "none", fontWeight: "bold" }}>
//             ➕ Add or Search Mentor by Interest
//           </a>
//         </div>
//       </div>

//       {/* Results */}
//       <div style={{ padding: "30px 40px" }}>
//         {loading ? (
//           <p>Loading...</p>
//         ) : error ? (
//           <p style={{ color: "red" }}>{error}</p>
//         ) : filteredMentors.length === 0 ? (
//           <p style={{ color: "#8D6E63" }}>No mentors found matching "{searchTerm}".</p>
//         ) : (
//           <div className="mentor-grid" style={{
//             display: "flex",
//             flexWrap: "wrap",
//             gap: "20px",
//             justifyContent: "center"
//           }}>
//             {filteredMentors.map((mentor) => (
//               <div key={mentor.id} className="col-sm-3">
//                 <MentorCard mentor={mentor} />
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

//export default Maincover;

import React, { useState, useEffect } from "react";
import MentorCard from './MentorCard';
import './style.css';

function Maincover() {
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchMentors = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/mentor-objects");
        const data = await response.json();
        if (response.ok) {
          setMentors(data.mentorObjects || []);
        } else {
          setError(data.error || "Failed to fetch mentors.");
        }
      } catch (err) {
        setError("Error fetching data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMentors();
  }, []);

  const filteredMentors = mentors.filter((mentor) => {
    const name = mentor?.name || "";
    const skills = Array.isArray(mentor.skills) ? mentor.skills : [];
    return (
      name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      skills.some(skill =>
        skill.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  });

  return (
    <>
      {/* Header & Search Section */}
      <div style={{
        background: "linear-gradient(to right, #f3e5f5, #ede7f6)",
        padding: "60px 20px",
        textAlign: "center",
        fontFamily: "Segoe UI, sans-serif",
        minHeight: "40vh"
      }}>
        <h1 style={{ color: "#4E342E", fontSize: "38px", marginBottom: "10px" }}>
          🔍 Find Your Ideal Mentor
        </h1>
        <p style={{ color: "#6D4C41", fontSize: "18px", marginBottom: "30px" }}>
          Here's the list of mentors available for you.
        </p>

        {/* <input
          type="text"
          placeholder="Try searching 'React', 'UI/UX', or a name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "50%",
            maxWidth: "500px",
            padding: "14px 20px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "1.5px solid #B39DDB",
            outlineColor: "#7E57C2",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
          }}
        /> */}

        <div style={{ marginTop: "15px" }}>
          <a href="/m-input" style={{ color: "#5E35B1", textDecoration: "none", fontWeight: "bold" }}>
            ➕ Add or Search Mentor by Interest
          </a>
        </div>
      </div>

      {/* Results */}
      <div style={{ padding: "30px 40px" }}>
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p style={{ color: "red" }}>{error}</p>
        ) : filteredMentors.length === 0 ? (
          <p style={{ color: "#8D6E63" }}>No mentors found matching "{searchTerm}".</p>
        ) : (
          <div className="mentor-grid" style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            justifyContent: "center"
          }}>
            {filteredMentors.map((mentor) => (
              <div key={mentor.id} className="col-sm-3">
                <MentorCard mentor={mentor} />
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Maincover;


