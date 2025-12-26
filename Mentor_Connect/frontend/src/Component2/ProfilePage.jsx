import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const mentors = [
  {
    name: "Ramesh Patil",
    role: "Android Developer",
    experience: "15 years",
    company: "Google",
    image: "/src/assets/profile1.jpg", 
  },
  {
    name: "Suresh Patil",
    role: "Frontend Developer",
    experience: "5+ years of experience",
    company: "Amazon",
    image: "/src/assets/profile2.jpg",
  },
  {
    name: "Himanshu Agarwal",
    role: "Backend Developer",
    experience: "20 years in java",
    company: "Walmart",
    image: "/src/assets/profile3.avif",
  },
  {
    name: "Ankit Sharma",
    role: "UI Designer",
    experience: "12 years",
    company: "Atlassian",
    image: "/src/assets/profile4.avif",
  },

  {
    name: "Harshit Gupta",
    role: "Software Developer",
    experience: "4 Years",
    image: "/src/assets/profile6.jpg",
    company: "MasterCard",
  },
];

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

const ProfilePage = () => {
  return (
    <div className="container mt-4">
      <h2 className="mb-3">Mentor Profiles</h2>
      <Slider {...settings}>
        {mentors.map((mentor, index) => (
          <div key={index} className="px-2">
            <div className="card shadow-sm">
              <img src={mentor.image} className="card-img-top" alt={mentor.name} />
              <div className="card-body">
                <h5 className="card-title">{mentor.name}</h5>
                <span className="badge bg-success mb-2">{mentor.company}</span>
                <p className="card-text">{mentor.role}</p>
                <small className="text-muted">{mentor.experience}</small>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ProfilePage;
