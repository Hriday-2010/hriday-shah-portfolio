import gsap from "gsap";
import Flip from "gsap/Flip";
import ScrollToPlugin from "gsap/ScrollToPlugin";

gsap.registerPlugin(Flip, ScrollToPlugin);
import React, { useEffect, useRef, useState } from "react";
import { AiOutlineClose, AiOutlineMenu, AiOutlineFundProjectionScreen, AiOutlineUser, AiOutlineMail, AiOutlineBulb, AiOutlineFileText } from "react-icons/ai";
import { BsBriefcase } from "react-icons/bs";
import { NavbarContext } from "../context";
import { CloseButton, MenuButton } from "./form";
import { StyledNavbar } from "./Navbar.styled";
import { NavbarItem, Cat } from "./ui";

export const Navbar = ({ children }) => {
  const activeDot = useRef(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const [currentPage, setCurrentPage] = useState(null);
  const [navBarVisible, setNavBarVisible] = useState(false);

  const handelDotMovement = (e) => {
    setIsScrolling(true);
    // Handle both event object and direct ID string/object
    const targetId = e.currentTarget ? e.currentTarget.id : (e.target ? e.target.id : e);

    if (e.scroll !== false) {
      // Use GSAP for controlled smooth scrolling
      gsap.to(window, {
        duration: 0.1, // Fast but smooth
        scrollTo: { y: `#${targetId}-page`, offsetY: 0 },
        ease: "power2.inOut"
      });
    }

    // Update active dot position logic
    const navItem = document.getElementById(targetId);
    if (navItem && activeDot.current) {
      const state = Flip.getState(activeDot.current);
      navItem.appendChild(activeDot.current);

      document.querySelectorAll(".navbar-item").forEach((el) => {
        el.classList.remove("active");
      });
      navItem.classList.add("active");

      Flip.from(state, {
        duration: 0.5,
        absolute: true,
        ease: "elastic.out(1,0.8)",
      });
    }
    setIsScrolling(false);
  };

  useEffect(() => {
    if (currentPage && isScrolling === false) {
      handelDotMovement({
        target: document.getElementById(currentPage),
        scroll: false,
      });
    }
  }, [currentPage]);

  useEffect(() => {
    gsap.registerPlugin(Flip, ScrollToPlugin);
  }, []);

  return (
    <>
      <StyledNavbar className="active">
        <ul>
          <li>
            <NavbarItem
              className="navbar-item"
              onClick={handelDotMovement}
              id="about"
              aria-label="About"
            >
              <AiOutlineUser size={24} />
            </NavbarItem>
          </li>
          <li>
            <NavbarItem
              className="navbar-item"
              onClick={handelDotMovement}
              id="experience"
              aria-label="Experience"
            >
              <BsBriefcase size={24} />
            </NavbarItem>
          </li>
          <li>
            <NavbarItem
              className="navbar-item"
              onClick={handelDotMovement}
              id="skills"
              aria-label="Skills"
            >
              <AiOutlineBulb size={24} />
            </NavbarItem>
          </li>
          <li className="home_navbar-item">
            <NavbarItem
              className="navbar-item"
              onClick={(e) => {
                handelDotMovement({ target: document.getElementById("home") });
              }}
              id="home"
              aria-label="Home"
            >
              <Cat />
              <div className="dot" ref={activeDot} />
            </NavbarItem>
          </li>
          <li>
            <NavbarItem
              className="navbar-item"
              onClick={handelDotMovement}
              id="projects"
              aria-label="Projects"
            >
              <AiOutlineFundProjectionScreen size={24} />
            </NavbarItem>
          </li>
          <li>
            <NavbarItem
              className="navbar-item"
              onClick={() => window.open("https://drive.google.com/file/d/1J8xwSqo1_xK4Bp3jRHaBn8HJVvGF4F82/view?usp=sharing", "_blank")}
              id="resume"
              aria-label="Resume"
            >
              <AiOutlineFileText size={24} />
            </NavbarItem>
          </li>
          <li>
            <NavbarItem
              className="navbar-item"
              onClick={handelDotMovement}
              id="contact"
              aria-label="Contact"
            >
              <AiOutlineMail size={24} />
            </NavbarItem>
          </li>
        </ul>
      </StyledNavbar>
      <NavbarContext.Provider value={setCurrentPage}>
        {children}
      </NavbarContext.Provider>
    </>
  );
};
