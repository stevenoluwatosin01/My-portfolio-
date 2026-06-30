import React, { useState } from "react";
import "./Navbar.css";
import { ChevronDown, Clock, House, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import logoDark from "../assets/logo-dark.png";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(null);
  return (
    <>
      <div className="container">
        <div className="topbar">
          <div className="topbar-left">
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "9px",
              }}
            >
              <MapPin size={14} color="#e8a020" fill="#e8a020" />
              1010 Avenue, NewYork, NY 102030 US.
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              {" "}
              <Phone size={14} color="#e8a020" fill="#e8a020" />
              212 386 5575, 212 386 5576
            </span>
          </div>
          <div className="topbar-left">
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <Clock size={14} color="#e8a020" />
              Mon-Sat, 8.00-18.00. Sunday CLOSED
            </span>
          </div>
        </div>
      </div>
      {/* main Nav */}
      <div>
        <nav className="navbar">
          <div className="navbar-div">
            <Link to="/">
              <img className="logo" src={logoDark} alt="logo" />
            </Link>

            {/* nav-list */}
            <ul className="nav-links">
              <li
                onMouseEnter={() => setOpenMenu("Home")}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <span>
                  Home <ChevronDown size={14} />
                </span>

                {openMenu == "Home" && (
                  <ul className="dropdown">
                    <li>
                      <Link to="/">Slider Header</Link>
                    </li>
                    <li>
                      <Link to="/slider header">Slider Classic</Link>
                    </li>
                    <li>
                      <Link to="/static header">Static Header</Link>
                    </li>
                    <li>
                      <Link to="/slider header">Static Classic</Link>
                    </li>
                  </ul>
                )}
              </li>
              <li
                onMouseEnter={() => setOpenMenu("Pages")}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <span>
                  Pages <ChevronDown size={14} />
                </span>

                {openMenu == "Pages" && (
                  <ul className="dropdown">
                    <li>
                      <Link to="/services">Services</Link>
                    </li>

                    <li>
                      <Link to="/about me">About</Link>
                    </li>

                    <li>
                      <Link to="/login">Login</Link>
                    </li>

                    <li>
                      <Link to="/registration">Registration</Link>
                    </li>
                    <li>
                      <Link to="/alumini">Alumini</Link>
                    </li>
                  </ul>
                )}
              </li>
              <li
                onMouseEnter={() => setOpenMenu("News")}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <span>News</span>
                <ChevronDown size={14} />
                {openMenu == "News" && (
                  <ul className="dropdown">
                    <li>
                      <Link to="/newsroom">NewsRoom</Link>
                    </li>
                    <li>
                      <Link to="/singlenews">Single News</Link>
                    </li>
                  </ul>
                )}
              </li>
              <li
                onMouseEnter={() => setOpenMenu("Elements")}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <span>Elements</span>
                <ChevronDown size={14} />
                {openMenu == "Elements" && (
                  <ul className="dropdown">
                    <li>
                      <Link to="/buttons">Buttons</Link>
                    </li>
                    <li>
                      <Link to="/colors">Colors</Link>
                    </li>
                    <li>
                      <Link to="/grids">Grids</Link>
                    </li>
                  </ul>
                )}
              </li>
              <li>
                <span>
                  <Link to="/contact">Contact</Link>
                </span>
              </li>

              <li
                onMouseEnter={() => setOpenMenu("Docs")}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <span>Docs</span>
                <ChevronDown size={14} />
                {openMenu == "Docs" && (
                  <ul className="dropdown">
                    <li>
                      <Link to="/docs1">Docs1</Link>
                    </li>
                    <li>
                      <Link to="/docs2">Docs2</Link>
                    </li>
                  </ul>
                )}
              </li>
            </ul>
          </div>
          <Link className="purchase-btn" to="/purchase">
            Purchase
          </Link>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
