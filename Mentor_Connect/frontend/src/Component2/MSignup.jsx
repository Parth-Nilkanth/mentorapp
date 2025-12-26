import { useState } from "react";
import { useNavigate } from "react-router-dom";

const MSignup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [experience, setExperience] = useState("");
  const [expertise, setExpertise] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [skills, setSkills] = useState("");
  const [linkedin, setLinkedin] = useState("");

  const signUser = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("expertise", expertise);
    formData.append("experience", experience);
    formData.append("skills", skills);
    formData.append("linkedin", linkedin);
    formData.append("f1", event.target.f1.files[0]);

    try {
      const response = await fetch("http://localhost:5000/msignup", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (data.success) {
        navigate("/mlogin");
      } else {
        alert("Email exists, please try logging in!");
      }
    } catch (err) {
      console.error("Error:", err);
    }
  };

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">
        {/* Left side: form */}
        <div className="col-md-6 d-flex align-items-center justify-content-center bg-white">
          <div className="w-75">
            <h3 className="mb-4 text-center">Mentor Signup</h3>
            <form onSubmit={signUser}>
              <div className="mb-3">
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="text"
                  name="expertise"
                  className="form-control"
                  placeholder="Expertise"
                  value={expertise}
                  onChange={(e) => setExpertise(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="number"
                  name="experience"
                  className="form-control"
                  placeholder="Experience (Years)"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="text"
                  name="skills"
                  className="form-control"
                  placeholder="Skills (comma-separated)"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="url"
                  name="profile"
                  className="form-control"
                  placeholder="LinkedIn Profile"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <input
                  type="file"
                  name="f1"
                  className="form-control"
                  required
                />
              </div>
              <button type="submit" className="btn btn-dark w-100">
                Sign Up
              </button>
            </form>
          </div>
        </div>

        {/* Right side: full-height image */}
        <div
          className="col-md-6 d-none d-md-block p-0"
          style={{
            backgroundImage: "url('/src/assets/image.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
      </div>
    </div>
  );
};

export default MSignup;
