import "../css/component_css/Navbar.css";
import { CgMenu } from "react-icons/cg";
import { IoClose } from "react-icons/io5";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from '../assets/logo.png'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="header">
      <div className={`navbar ${menuOpen ? "active" : ""}`}>
        <ul>
          <li style={{ cursor: "default", display:'flex', alignItems:'center', justifyContent:"center"}}>
            <img src={logo} alt="logo" height={60} width={60}  />
          </li>
          <li >
            <NavLink to="/" className="action">Home</NavLink>
          </li>
          <li>
            <NavLink to="/explore"> Explore</NavLink>
          </li>
          <li>
            <NavLink to="/trending">Trending</NavLink>
          </li>
          <li>
            <NavLink to="/mybooks">My Books</NavLink>
          </li>
          <li>
            <NavLink to="/profile">Profile</NavLink>
          </li>
        </ul>
      </div>

      {menuOpen ? (
        <IoClose
          size={40}
          className="barmenu"
          onClick={() => setMenuOpen(false)}
        />
      ) : (
        <CgMenu
          size={40}
          className="barmenu"
          onClick={() => setMenuOpen(true)}
        />
      )}
    </div>
  );
};

export default Navbar;
