import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      
      <div className="logo">
        <img src="/logo.png" alt="logo" />

        <div className="logo-text">
          <span className="brand">
            <span className="blue">MyTour</span>
            <span className="green">Insurance</span>
          </span>
          <span className="tagline">TRAVEL PROTECTED. ALWAYS.</span>
        </div>
      </div>

      <div>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#careers">Careers</a>
        <a href="#contact">Contact</a>
      </div>

    </nav>
  );
}

export default Navbar;