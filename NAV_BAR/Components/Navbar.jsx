import reactLogo from "../assets/react.svg";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <img
          src={reactLogo}
          alt="React Logo"
          className="react-logo"
        />
        <span>React App</span>
      </div>

      <ul className="nav-links">
        <li>
          <a href="#">Home</a>
        </li>

        <li>
          <a href="#">About</a>
        </li>

        <li>
          <a href="#">Services</a>
        </li>

        <li>
          <a href="#">Contact</a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;