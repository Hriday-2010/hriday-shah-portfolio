import { Canvas } from "@react-three/fiber";
import gsap from "gsap";
import Flip from "gsap/Flip";
import React, { useEffect } from "react";
import { Page } from "../../components/Page";
import { blue, green, yellow } from "../../utils";
import { Educations, Paragraph, SkillsWrapper, Text } from "./About.styled";
import { AboutItem } from "./AboutItem";
import Skills from "./SkillBall";
import VIT from "../../assets/images/VIT.svg.png";
import Vid from "../../assets/images/Vid.png";
import STG from "../../assets/images/Grerg.png";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { useIsMobile } from "../../hooks";

export const About = () => {
  const { isMobile } = useIsMobile();
  const { ref, inView } = useInView({});
  const [show, setShow] = useState(inView);
  useEffect(() => {
    setShow(inView);
  }, [inView]);

  useEffect(() => {
    gsap.registerPlugin(Flip);
    let cards = document.querySelectorAll(".about-item");
    cards.forEach((card, i) => {
      if (i === 0) {
        card.classList.add("active");
      }
      card.addEventListener("mouseenter", (e) => {
        if (card.classList.contains("active")) {
          return;
        }
        const state = Flip.getState(cards);
        cards.forEach((c) => {
          c.classList.remove("active");
        });
        card.classList.add("active");
        Flip.from(state, {
          duration: 0.5,
          ease: "elastic.out(1,0.9)",
          // absolute: true, // Removed to keep element in flow and push content down smoothly
        });
      });
    });
  }, []);
  return (
    <div ref={ref}>
      <Page header="About">
        <Text>
          <Paragraph>
            Hi, I’m Hriday the guy who went from noting CNBC stock prices for his grandfather to building AI models that predict markets, classify whales, and occasionally bully GPUs into submission.
            <br />I work across deep learning, finance, and even biomedical tech because I treat career paths like Netflix genres, why pick one? My projects usually start as curiosities, turn into prototypes, and somehow end up looking like sci-fi gadgets.
            <br />Welcome to my digital hideout equal parts caffeine, code, and quiet flexes.

          </Paragraph>
          <Educations>
            <AboutItem
              color={blue}
              active
              data={{
                title: "Vellore Institute of Technology",
                p: "Bachelors of Computer Engineering with Specialisation in Data Analytics (2021-2025)",
                image: VIT,
              }}
            />
            <AboutItem
              color={green}
              data={{
                title: "Vidyaniketan Jr College of Commerce and Science",
                p: "High School (2019-2021)",
                image: Vid,
              }}
            />
            <AboutItem
              color={yellow}
              data={{
                title: "St. Gregorios High School",
                p: "Secondary Education (2009-2019)",
                image: STG,
              }}
            />
          </Educations>
        </Text>
        <SkillsWrapper>
          {show ? (
            <Canvas camera={{ position: [0, 0, isMobile ? 15 : 18] }}>
              <Skills />
            </Canvas>
          ) : (
            `${inView}`
          )}
        </SkillsWrapper>
      </Page>
    </div>
  );
};
