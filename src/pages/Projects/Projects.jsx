import React, { useState } from "react";
import { Page } from "../../components/Page";
import { projects } from "../../data";
import { ProjectItem } from "./ProjectItem";
import { ProjectContainer } from "./Projects.styled"; // Keeping this import as ProjectContainer is still used as a wrapper
import { ProjectDetailModal } from "./ProjectDetailModal";
import { blue, red, green, yellow } from "../../utils";
import { InteractiveMarquee } from "../../components/ui/InteractiveMarquee";

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleSelect = (project, index) => {
    setSelectedProject(project);
    setSelectedIndex(index);
  };

  const colors = [blue, yellow, red, green];
  const modalColor = selectedProject ? colors[selectedIndex % colors.length] : blue;

  return (
    <Page header="Projects">
      <span style={{
        gridColumn: "2/8",
        color: "#aaa",
        fontSize: "0.9rem",
        marginBottom: "-1rem",
        display: "block",
        marginTop: "-1rem"
      }}>
        — hover for preview click for more
      </span>

      {/* Container to position the marquee in the grid */}
      <ProjectContainer id="projects-page">
        <InteractiveMarquee speed={2}>
          {/* Duplicate projects for seamless infinite loop */}
          {[...projects, ...projects].map((project, index) => (
            <div key={index} onClick={() => handleSelect(project, index)} style={{ cursor: 'pointer', flexShrink: 0 }}>
              <ProjectItem data={project} index={index} />
            </div>
          ))}
        </InteractiveMarquee>
      </ProjectContainer>

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          brandColor={modalColor}
        />
      )}
    </Page>
  );
};
