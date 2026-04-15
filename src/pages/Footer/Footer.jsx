import "./Footer.css"
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {

  return (
    <footer className="footer">

      <div className="footer-container">

        <p>© 2026 Vaishnavi Gajjala</p>

        <div className="social-icons">
          <a href="https://github.com/Vaishnavi11656" target="_blank" rel="noreferrer"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/vaishnavi-gajjala88/" target="_blank" rel="noreferrer"><FaLinkedin /></a>
        </div>

      </div>

    </footer>
  )

}

export default Footer;