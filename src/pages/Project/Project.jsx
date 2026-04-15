import "./Project.css";
import instagramImg from "../../assets/images/instagram_clone.png";
import resumeMatcherImg from "../../assets/images/resume_matcher.jpg";
import objectRecognitionImg from "../../assets/images/object_recognition.jpg";

const projects = [
  {
    title: "Instagram-Style Social Media App",
    img: instagramImg,
    desc: "Full-stack social platform with user authentication, post creation, likes/unlike functionality and 15+ RESTful API endpoints. Secured with JWT authentication reducing unauthorized requests by 40%.",
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    github: "https://github.com/Vaishnavi11656/instagram-clone",
  },
  {
    title: "AI Resume–Job Description Matcher Extension",
    img: resumeMatcherImg,
    desc: "Chrome extension integrating Groq LLM API to match resumes against job descriptions in real time. Processes 1,000+ resume terms and computes ATS compatibility scores.",
    skills: ["React.js", "Node.js", "Express.js", "Groq LLM API", "Chrome Extension"],
    github: "https://github.com/Vaishnavi11656/Resume-JD-Matcher-Chrome-Extension",
  },
  {
    title: "AI-Based Object Recognition Web Application",
    img: objectRecognitionImg,
    desc: "AI-powered web app using Gemini API for real-time object detection via live camera on HTML Canvas. Implemented retry and fallback mechanisms improving API reliability by 30%.",
    skills: ["JavaScript", "Gemini API", "HTML Canvas", "CSS"],
    github: "https://github.com/Vaishnavi11656/ai-object-recognition-hackathon",
  }
];

export default function Project() {

  return (
    <section className="project reveal" id="project">

      <div className="title">
        <h2>Projects</h2>
      </div>

      <div className="projects-container">

        {projects.map((project, index) => (
          <div className="project-card" key={index}>

            <img src={project.img} alt={project.title} />

            <h3>{project.title}</h3>

            <p>{project.desc}</p>

            <div className="skills">
              {project.skills.map((skill, i) => (
                <a href="#" key={i}>{skill}</a>
              ))}
            </div>

            <div className="btns">
              <a href={project.github} target="_blank" rel="noreferrer" className="btn">
                <i className="fab fa-github"></i> GitHub
              </a>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}