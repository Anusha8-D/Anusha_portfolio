import "../Styles/Navbar.css";

export default function Navbar({ activeSection, setActiveSection, onHireMe }) {
  return (
    <nav className="navbar">
      <h2 className="logo">Frontend Developer</h2>

      <ul className="nav-links">
        <li><button onClick={() => setActiveSection("home")} className="nav-btn">Home</button></li>
        <li><button onClick={() => setActiveSection("about")} className="nav-btn">About</button></li>
        <li><button onClick={() => setActiveSection("projects")} className="nav-btn">Projects</button></li>
        <li><button onClick={() => setActiveSection("skills")} className="nav-btn">Skills</button></li>
        <li><button onClick={() => setActiveSection("contact")} className="nav-btn">Contact</button></li>
      </ul>

      <button className="btn" onClick={onHireMe}>Hire Me</button>
    </nav>
  );
}