import heroImg from "../assets/hero.jpg";
import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero">
      <img src={heroImg} alt="travel" className="hero-img" />

      <div className="hero-overlay">
        <h1>Secure Your Journey</h1>
        <p>Travel insurance for safe and stress-free trips.</p>
        <button>Get Started</button>
      </div>
    </section>
  );
}

export default Hero;