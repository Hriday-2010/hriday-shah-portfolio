import { Canvas } from "@react-three/fiber";
import React, { useContext, useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { NavbarContext } from "../../context";
import Dog from "./Dog";
import {
  AnimatedSpan,
  DogContainer,
  HomeWrapper,
  Name,
  Position,
  TextContainer,
} from "./Home.styled";

const ALPHABETS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const AnimatedName = ({ name }) => {
  const [header, setHeader] = useState(name);

  function animate() {
    let iteration = 0;
    let interval = setInterval(() => {
      let newStr = "";
      name.split("").forEach((element, index) => {
        let char = ALPHABETS[Math.round(Math.random() * 26)] ?? "M";
        if (index < iteration) {
          char = name[index];
        } else if (element === " ") {
          char = " ";
        }
        newStr += char;
      });
      setHeader(newStr);
      iteration += 1 / 3;
      if (iteration > name.length) {
        clearInterval(interval);
      }
    }, 40);
  }

  useEffect(() => {
    animate();
  }, []);

  return <Name onMouseEnter={animate}>{header}</Name>;
};

import { Button } from "../../components/form";
import { AiOutlineArrowDown } from "react-icons/ai";
import styled, { keyframes } from "styled-components";

const bounce = keyframes`
  0%, 20%, 50%, 80%, 100% {transform: translateY(0);} 
  40% {transform: translateY(-10px);} 
  60% {transform: translateY(-5px);} 
`;

const ScrollDown = styled.div`
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    color: #aaa;
    gap: 0.5rem;
    font-size: 0.9rem;
    
    .icon {
        animation: ${bounce} 2s infinite;
    }
    
    @media screen and (max-width: 720px) {
        bottom: 6rem; /* Adjust for navbar */
    }
`;

export const Home = () => {
  const { ref, inView } = useInView({
    threshold: 1,
  });

  const setPage = useContext(NavbarContext);

  useEffect(() => {
    if (inView) {
      setPage("home");
    }
  }, [inView]);

  const produceSpans = (name) => {
    return name.split("").map((letter, index) => (
      <AnimatedSpan
        index={index}
        letter={letter}
        aria-hidden="true"
        key={index}
      >
        {letter}
      </AnimatedSpan>
    ));
  };
  return (
    <HomeWrapper ref={ref} id="home-page" style={{ position: 'relative' }}>


      <TextContainer>
        <AnimatedName name="Hriday Shah" />
        <Position>
          <div className="text first" aria-label="Data Scientist">
            {produceSpans("Data Scientist")}
          </div>
          <div className="text second" aria-label="Quant Enthusiast">
            {produceSpans("Quant Enthusiast")}
          </div>
        </Position>

        {/* CTA Button */}
        <div style={{ marginTop: '1.5rem' }}>
          <a href="#projects-page" onClick={(e) => {
            e.preventDefault();
            import("gsap").then(gsap => {
              gsap.default.to(window, { duration: 1, scrollTo: "#projects-page" });
            });
          }}>
            <Button>View My Work</Button>
          </a>
        </div>
      </TextContainer>

      <DogContainer>
        <Canvas
          shadows
          camera={{ position: [0, 2, 5] }}>
          <Dog />
        </Canvas>
      </DogContainer>

      <ScrollDown>
        <span>Scroll Down</span>
        <AiOutlineArrowDown className="icon" />
      </ScrollDown>
    </HomeWrapper>
  );
};
