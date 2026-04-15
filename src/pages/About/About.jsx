import "./About.css";
import Skills from "./Skills";
import glassesGirl from "../../assets/images/img.png";

function About() {

  return (

    <div className="about" id="about">

      <div className="title">
        <h2>About Me</h2>
      </div>

      <div className="content">

        {/* GLASSES GIRL ONLY - no flip, no fierce */}
        <div className="photo-card">
          <img src={glassesGirl} alt="Vaishnavi" className="about-photo" />
        </div>

        <div className="text-about">
          <p>
            Hi, I'm Vaishnavi Gajjala, a passionate Full Stack Developer with a strong
            foundation in both frontend and backend technologies. I enjoy building modern,
            responsive, and interactive web applications that deliver great user experiences.
            I focus on clean design, efficient code, and scalable architecture using
            technologies like React.js, Node.js, Express.js, and MongoDB. I'm always
            learning new tools and improving my skills to create better digital products.
            My goal is to combine creativity with technology to build applications that
            are both beautiful and functional.
          </p>
        </div>

      </div>

      <Skills />

    </div>
  );
}

export default About;