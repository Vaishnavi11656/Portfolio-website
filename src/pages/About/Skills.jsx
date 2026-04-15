import "./Skills.css";

import {
    FaHtml5,
    FaCss3Alt,
    FaJs,
    FaReact,
    FaGitAlt,
    FaGithub,
    FaNodeJs,
    FaPython,
} from "react-icons/fa";

import {
    SiMongodb,
    SiExpress,
    SiMysql,
    SiPostman,
    SiTailwindcss,
    SiLeetcode,
} from "react-icons/si";

function Skills() {

    return (
        <div className="skills">
            <div className="skills-slider">
                <div className="skills-track">

                    <FaHtml5 title="HTML5" />
                    <FaCss3Alt title="CSS3" />
                    <FaJs title="JavaScript" />
                    <FaReact title="React.js" />
                    <FaPython title="Python" />
                    <SiMysql title="SQL" />
                    <FaNodeJs title="Node.js" />
                    <SiExpress title="Express.js" />
                    <SiMongodb title="MongoDB" />
                    <FaGitAlt title="Git" />
                    <FaGithub title="GitHub" />
                    <SiPostman title="Postman" />
                    <SiTailwindcss title="Tailwind CSS" />
                    <SiLeetcode title="Data Structures & Algorithms" />

                    {/* Duplicate for infinite scroll */}
                    <FaHtml5 title="HTML5" />
                    <FaCss3Alt title="CSS3" />
                    <FaJs title="JavaScript" />
                    <FaReact title="React.js" />
                    <FaPython title="Python" />
                    <SiMysql title="SQL" />
                    <FaNodeJs title="Node.js" />
                    <SiExpress title="Express.js" />
                    <SiMongodb title="MongoDB" />
                    <FaGitAlt title="Git" />
                    <FaGithub title="GitHub" />
                    <SiPostman title="Postman" />
                    <SiTailwindcss title="Tailwind CSS" />
                    <SiLeetcode title="Data Structures & Algorithms" />

                </div>
            </div>
        </div>
    );
}

export default Skills;