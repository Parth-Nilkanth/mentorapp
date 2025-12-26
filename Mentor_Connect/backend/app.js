const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const multer = require("multer")
const { pool } = require("./dbconnect");
const { spawn } = require('child_process');
const path = require('path')
const app = express();
app.use(cors()); // Allow requests from frontend
app.use(bodyParser.json()); // Parse JSON request body


app.post("/login", (req, res) => {
  const { email, password } = req.body;
  console.log(req.body);
  // Simulate user authentication (replace with actual database check)
  sql = "SELECT * FROM USERS WHERE EMAIL = $1 AND PASSWORD = $2"
  pool.query(sql,[email,password],(err,result)=>
{
        if(result.rows.length>0){
            res.json({ success: true, message:"Success", user : result.rows[0] });
            console.log(result.rows[0])
          } else {

            res.json({ success: false, message:"Failed" });
          }
})
});


app.post("/mlogin", (req, res) => {
  const { email, password } = req.body;
  console.log(req.body);
  // Simulate user authentication (replace with actual database check)
  sql = "SELECT * FROM mentors WHERE EMAIL = $1 AND PASSWORD = $2"
  pool.query(sql,[email,password],(err,result)=>
{
        if(result.rows.length>0){
            res.json({ success: true, message:"Success", mentor : result.rows[0] });
            console.log(result.rows[0])
          } else {

            res.json({ success: false, message:"Failed" });
          }
})
});



app.post("/signup", (req, res) => {
  const { name, email, dob , password , profession } = req.body;
  console.log(req.body);

  // Simulate user authentication (replace with actual database check)
  sql = "INSERT INTO USERS(NAME , EMAIL , DOB , PASSWORD , PROFESSION) VALUES($1 , $2 , $3 , $4 , $5)";
  pool.query(sql,[name, email, dob,  password, profession],(err,result)=>
    {
      if(err){
        res.json({ success: false, message: "Already registered" });
      } else {
        res.json({ success: true, message: "Record inserted sucessfully" });
      }


    })
});

//files routing changes:
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'frontend', 'public', 'img', 'mentors'));
  },
  filename: (req, file, cb) => {
    const fileName = `${req.body.email}.jpg`; // Use email to name the file
    cb(null, fileName);
  }
});

// Initialize multer with defined storage
const upload = multer({ storage });

app.post('/msignup', upload.single('f1'), (req, res) => {
  const { name, email, password, expertise, experience, skills, linkedin } = req.body;
  const imgUrl = `/img/mentors/${email}.jpg`;

  // Parse skills
  const parsedSkills = skills.match(/(?:[^\s,][^,]*)/g) || [];

  // Insert into database
  const sql = "INSERT INTO mentors (name, email, password, expertise, experience, skills, linkedin, img_url) VALUES ($1, $2, $3, $4, $5, $6::TEXT[], $7, $8)";
  pool.query(sql, [name, email, password, expertise, experience, parsedSkills, linkedin, imgUrl], (err, result) => {
    if (err) {
      res.json({ success: false, message: "Already registered mentor" });
      console.log(err.message);
    } else {
      res.json({ success: true, message: "Record inserted successfully" });
    }
  });
});

// new route to mentor recommendation
app.get("/api/mentors", (req, res) => {
  const userInterest = req.query.interest; // Read the 'interest' query parameter from the request

  if (!userInterest) {
    return res.status(400).json({ error: "Please provide an area of interest" });
  }

  // Split the user input into an array of interests
  const uin = userInterest.split(",").map(item => item.trim()); // Clean up any extra spaces

  // SQL query to match expertise or skills 
  const sql = `
    SELECT name, email, expertise, experience, skills, linkedin , img_url
    FROM mentors
    WHERE expertise ILIKE ANY ($1) OR EXISTS (
      SELECT 1
      FROM unnest(skills) skill
      WHERE skill ILIKE ANY ($2)
    )
  `;

  // Prepare the query parameters (PostgreSQL array format)
  const expertiseParams = uin.map(item => `%${item}%`); // For expertise, use partial matches
  const skillsParams = uin; // For skills, match exactly

  // Execute the query
  pool.query(sql, [expertiseParams, skillsParams], (err, result) => {
    if (err) {
      console.error("Error fetching mentors:", err.message);
      return res.status(500).json({ error: "An error occurred while fetching mentors" });
    }

    // Format the response
    const mentors = result.rows.map(mentor => ({
      name: mentor.name,
      email: mentor.email,
      expertise: mentor.expertise,
      experience: mentor.experience,
      skills: mentor.skills,
      linkedin: mentor.linkedin,
      img_url : mentor.img_url,
    }));

    res.status(200).json({ mentors });
  });
});


// New API route to return mentors as objects (structured differently)
app.get("/api/mentor-objects", (req, res) => {
  const sql = `
    SELECT name, email, expertise, experience, skills, linkedin , img_url
    FROM mentors
  `;

  pool.query(sql, [], (err, result) => {
    if (err) {
      console.error("Error fetching mentor objects:", err.message);
      return res.status(500).json({ error: "An error occurred while fetching mentor objects" });
    }

    // Format mentors as objects with additional or raw structure
    const mentorObjects = result.rows.map((mentor, index) => ({
      id: index + 1, 
      personalDetails: {
        name: mentor.name,
        email: mentor.email,
        linkedin: mentor.linkedin,
        img_url : mentor.img_url,
      },
      expertiseDetails: {
        expertise: mentor.expertise,
        experience: `${mentor.experience} `,
        skills: mentor.skills,
      },
    }));

    res.status(200).json({ mentorObjects });
  });
});



// meetings - API
app.post('/meetings', async (req, res) => {
  const { user_email, mentor_email, meeting_date, meeting_time, status } = req.body;
  if (!user_email || !mentor_email || !meeting_date || !meeting_time) {
      return res.status(400).json({ error: 'All fields are required!' });
  }

  try {
      // Check if mentor is already booked for this slot
      const existingMeeting = await pool.query(
          `SELECT * FROM meetings WHERE mentor_email = $1 AND meeting_date = $2 AND meeting_time = $3`,
          [mentor_email, meeting_date, meeting_time]
      );

      if (existingMeeting.rows.length > 0) {
          return res.status(400).json({ error: 'This time slot is already booked!' });
      }

      // Schedule the meeting if the slot is available
      const newMeeting = await pool.query(
          `INSERT INTO meetings (user_email, mentor_email, meeting_date, meeting_time, status)
           VALUES ($1, $2, $3, $4, $5) RETURNING *`,
          [user_email, mentor_email, meeting_date, meeting_time, status || 'scheduled']
      );
      
      res.json(newMeeting.rows[0]);
  } catch (err) {
      console.error(err.message);
      res.status(500).json({ error: 'Server error' });
  }
});

// Get all meetings
app.get('/meetings', async (req, res) => {
  try {
      const allMeetings = await pool.query(`SELECT * FROM meetings`);
      res.json(allMeetings.rows); // Return all scheduled meetings
  } catch (err) {
      console.error(err.message);
      res.status(500).json({ error: 'Server error' });
  }
});

// Delete a meeting
app.delete('/meetings/:id', async (req, res) => {
  try {
      const { id } = req.params;
      await pool.query(`DELETE FROM meetings WHERE meeting_id = $1`, [id]);
      res.json({ message: 'Meeting deleted successfully' });
  } catch (err) {
      console.error(err.message);
      res.status(500).json({ error: 'Server error' });
  }
});


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
