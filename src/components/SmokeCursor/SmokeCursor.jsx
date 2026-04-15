import { useEffect, useRef } from "react";

export default function SmokeCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let particles = [];
    const mouse = { x: 0, y: 0, moved: false };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.moved = true;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    resize();

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 30 + 20; // Varied sizes
        this.angle = Math.random() * Math.PI * 2;
        this.velocity = Math.random() * 0.5 + 0.2;
        this.speedX = Math.cos(this.angle) * this.velocity;
        this.speedY = Math.random() * -1 - 0.5; // Natural rise
        this.color = "rgba(230, 230, 240,"; // Ethereal off-white
        this.opacity = 0.25;
        this.life = 1;
        this.decay = Math.random() * 0.008 + 0.004;
        this.turbulence = Math.random() * 0.05 - 0.025;
      }

      update() {
        this.angle += this.turbulence; // Swirl effect
        this.speedX += Math.cos(this.angle) * 0.02;
        this.x += this.speedX;
        this.y += this.speedY;
        this.size += 0.8; 
        this.opacity -= this.decay;
        this.life -= this.decay;
      }


      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color + this.opacity + ")";
        ctx.fill();
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (mouse.moved) {
        // Only spawn when moving
        for (let i = 0; i < 2; i++) {
          particles.push(new Particle(mouse.x, mouse.y));
        }
        mouse.moved = false;
      }

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        if (particles[i].life <= 0) {
          particles.splice(i, 1);
          i--;
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 2, // Layered behind the character
        mixBlendMode: "screen", // Helps with "ethereal" look
      }}
    />
  );
}
