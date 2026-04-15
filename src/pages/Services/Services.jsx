import "./Services.css"
import { FaCode, FaServer, FaDatabase, FaPalette, FaLayerGroup } from "react-icons/fa";

function Services() {

  return (

    <div className="services" id="serv">

      <div className="title">
        <h2>Services</h2>
      </div>

      <div className="services-container">

        <div className="service-card">
          <FaCode className="service-icon" />
          <h3>Frontend Development</h3>
          <p>Building modern, responsive and interactive web interfaces using React.js, HTML, CSS, JavaScript and Tailwind CSS.</p>
        </div>

        <div className="service-card">
          <FaServer className="service-icon" />
          <h3>Backend Development</h3>
          <p>Developing robust server-side applications with Node.js, Express.js, REST API design and JWT Authentication.</p>
        </div>

        <div className="service-card">
          <FaDatabase className="service-icon" />
          <h3>Database Design</h3>
          <p>Designing and managing databases using MongoDB and SQL with focus on performance and data integrity.</p>
        </div>

        <div className="service-card">
          <FaLayerGroup className="service-icon" />
          <h3>Full Stack Development</h3>
          <p>Building complete web applications from frontend UI to backend APIs with authentication and scalable architecture.</p>
        </div>

        <div className="service-card">
          <FaPalette className="service-icon" />
          <h3>UI Design</h3>
          <p>Designing clean, modern and user-friendly interfaces with focus on usability and responsive layouts.</p>
        </div>

      </div>

    </div>

  )

}

export default Services;