import React from "react";
import "../../Style/Navbar.css";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import Nav from "../Navbar/Navbar.js";
import { PiHandbagThin } from "react-icons/pi";
import { CiUser } from "react-icons/ci";
import { CiSearch } from "react-icons/ci";
import { HiOutlineMail } from "react-icons/hi";
import { FiPhone } from "react-icons/fi";
const Navbar = () => {
  return (
    <>
      {/* Navtitle */}

      <div className="navbar-title">
        <div className="navbar-icons">
          {/* <span><FaWhatsapp/></span> */}
          <span>
            <FaInstagram />
          </span>
        </div>
        <div className="navbar-para">
          <p>Welcom To Our Pinky Bouquite</p>
        </div>

        <div className="navbar-email">
          <p>pinkybouquite@gmail.com</p>
          <span>| </span>
          <p>+91 7865437523</p>
        </div>
      </div>

      {/* Navbar Page */}
      <div className="navbar-section">
        <div>
          <img className="navbar-img" src="img-1.png " alt="" />
        </div>
        <div className="navbar-container">
          {Nav.map((x) => (
            <div className="navbar-items" key={x.id}>
              <p>{x.content}</p>
            </div>
          ))}
        </div>

        <div className="navbar-icon">
          <span>
            <CiSearch />
          </span>
          <span>
            <PiHandbagThin />
          </span>
          <span>
            <CiUser />
          </span>
        </div>
      </div>
    </>
  );
};
export default Navbar;
