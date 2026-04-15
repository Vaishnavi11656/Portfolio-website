import "./Hero.css";
import { useState, useRef } from "react";
import { motion } from "framer-motion";

const photo = "/Portfolio-website/OldPhoto.png";
const photoHover = "/Portfolio-website/PhotoHover2.png";

export default function Hero() {

    const [maskPos, setMaskPos] = useState({ x: -200, y: -200 });
    const [parallaxPos, setParallaxPos] = useState({ x: 0, y: 0 });
    const [hover, setHover] = useState(false);

    const wrapperRef = useRef(null);

    const smoothPos = useRef({ x: -200, y: -200 });

    const handleMouseMove = (e) => {

        const rect = wrapperRef.current.getBoundingClientRect();

        const targetX = e.clientX - rect.left;
        const targetY = e.clientY - rect.top;

        /* smoothing movement */
        smoothPos.current.x += (targetX - smoothPos.current.x) * 0.25;
        smoothPos.current.y += (targetY - smoothPos.current.y) * 0.25;

        setMaskPos({

            x: smoothPos.current.x,
            y: smoothPos.current.y

        });

        // Parallax calculation
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        const moveX = (e.clientX - centerX) / 50;
        const moveY = (e.clientY - centerY) / 50;
        setParallaxPos({ x: moveX, y: moveY });

    };


    return (

        <div className="hero" id="hero">

            {/* BACKGROUND TEXT */}

            <div className="hero-bg-wrapper">
                <motion.div
                    className="hero-bg-text left"
                    initial={{ opacity: 0, x: -100 }}
                    animate={{
                        opacity: 0.18,
                        x: parallaxPos.x * -1, // Parallax movement
                        y: parallaxPos.y * -1
                    }}
                    transition={{ type: "spring", stiffness: 50, damping: 20 }}
                >
                    Hi! I'm
                </motion.div>

                <motion.div
                    className="hero-bg-text right"
                    initial={{ opacity: 0, x: 100 }}
                    animate={{
                        opacity: 0.18,
                        x: parallaxPos.x * -1, // Parallax movement
                        y: parallaxPos.y * -1
                    }}
                    transition={{ type: "spring", stiffness: 50, damping: 20 }}
                >
                    Vaishnavi
                </motion.div>
            </div>



            {/* BUTTONS */}

            <div className="hero-content">

                <div className="hero-buttons">

                    <a href="#contact" className="btn-primary">
                        Contact
                    </a>

                    <a href="#about" className="btn-secondary">
                        Who I'm
                    </a>

                </div>

            </div>


            {/* CHARACTER */}

            <div
                className="hero-image-wrapper"
                ref={wrapperRef}

                onMouseMove={handleMouseMove}

                onMouseEnter={() => setHover(true)}

                onMouseLeave={() => {

                    setHover(false);

                }}

            >

                <img
                    src={photo}
                    className="char-img base"
                />

                <img
                    src={photoHover}
                    className="char-img fierce"

                    style={{

                        opacity: hover ? 1 : 0,

                        WebkitMaskImage:

                            `radial-gradient(circle ${hover ? 95 : 0
                            }px at ${maskPos.x}px ${maskPos.y}px,
black 0px,
black ${hover ? 70 : 0}px,
rgba(0,0,0,0.6) ${hover ? 90 : 0}px,
transparent ${hover ? 125 : 0}px)`,

                        maskImage:

                            `radial-gradient(circle ${hover ? 95 : 0
                            }px at ${maskPos.x}px ${maskPos.y}px,
black 0px,
black ${hover ? 70 : 0}px,
rgba(0,0,0,0.6) ${hover ? 90 : 0}px,
transparent ${hover ? 125 : 0}px)`

                    }}
                />
            </div>

        </div>

    );

}