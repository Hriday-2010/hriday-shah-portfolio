import React from "react";
import { useInView } from "react-intersection-observer";
import { Button } from "../../components/form/";
import { Cube, Face } from "./ProjectItem.styled";
import { blue, red, green, yellow } from "../../utils";

export const ProjectItem = ({ data, index }) => {
  const { ref, inView } = useInView();

  // Cycle order: LinkedIn (blue), GitHub (yellow), Resume (red), Email (green)
  const colors = [blue, yellow, red, green];
  const brandColor = colors[index % colors.length];

  return (
    <Cube ref={ref} className={inView ? "fadeIn" : null} index={index} brandColor={brandColor}>
      <Face className="face-1" image={data.image} brandColor={brandColor}>
        <div className="img"></div>
        <div className="content">
          <h3 className="text-h">
            {data.title}
            <span style={{ fontSize: '0.6rem', fontWeight: 'normal', opacity: 0.7, marginLeft: '0.5rem' }}>
              (hover for preview, click for more)
            </span>
          </h3>
          <p className="text-p">{data.description}</p>
          <div className="buttons">
            {data.github && (
              <a href={data.github} target="_blank" rel="noopener noreferrer">
                <Button sm>Github</Button>
              </a>
            )}
            {data.link && (
              <a href={data.link} target="_blank" rel="noopener noreferrer">
                <Button sm>Visit</Button>
              </a>
            )}
          </div>
        </div>
      </Face>
      <Face className="face-2" brandColor={brandColor}>
        <div className="text">{data.description}</div>
      </Face>
      <Face className="face-3" brandColor={brandColor}>
        <div className="text">{data.title}</div>
      </Face>
    </Cube>
  );
};
