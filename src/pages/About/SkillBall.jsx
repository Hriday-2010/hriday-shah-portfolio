import { useFrame, extend } from "@react-three/fiber";
import SpriteText from "three-spritetext";
import { OrbitControls, Line } from "@react-three/drei";
import { useRef, useMemo } from "react";
import { useIsMobile } from "../../hooks";
import * as THREE from 'three';

extend({ SpriteText });

const Skills = () => {
  const { isMobile } = useIsMobile();

  // 1. Generate stable positions once
  const skillData = useMemo(() => {
    const skills = [
      "Books", "Coffee", "Data Science", "Artificial Intelligence", "Machine Learning",
      "Quants", "Sports", "Mathematics", "Statistics", "Finance",
      "Algorithms", "Research", "Coding", "Innovation", "Strategy",
    ];

    // Helper to get random coord 
    const getPos = (k) => {
      let a = Math.random();
      let b = Math.random();
      return b > 0.5 ? a * k : a * -1 * k;
    };

    return skills.map(name => ({
      name,
      pos: new THREE.Vector3(getPos(80), getPos(80), getPos(80))
    }));
  }, []);

  // 2. Generate connections (1-3 lines per skill)
  const connections = useMemo(() => {
    const lines = [];
    const count = skillData.length;

    // For each skill, connect to 1-3 random OTHER skills
    skillData.forEach((skill, index) => {
      const numConnections = Math.floor(Math.random() * 3) + 1; // 1 to 3
      for (let i = 0; i < numConnections; i++) {
        const targetIndex = Math.floor(Math.random() * count);
        if (targetIndex !== index) {
          lines.push([skill.pos, skillData[targetIndex].pos]);
        }
      }
    });
    return lines;
  }, [skillData]);

  const g = useRef();
  useFrame((state) => {
    if (g.current) {
      // Base rotation (slow idle spin)
      g.current.rotation.x += 0.00053;
      g.current.rotation.y += 0.00053;

      // Mouse directional influence
      // Rotation speed factor
      const rotationIntensity = 0.005;

      // Rotate based on mouse position from center
      // state.mouse.x/y are normalized (-1 to +1)
      g.current.rotation.y += state.mouse.x * rotationIntensity;
      g.current.rotation.x -= state.mouse.y * rotationIntensity;
    }
  });

  return (
    <>
      <OrbitControls enablePan={false} enableZoom={false} />
      <pointLight position={[-2, 2, 2]} args={["#fff", 0.3]} />
      <group ref={g} position={[0, 2, 0]} scale={0.1}>
        {/* Render Skills Text */}
        {skillData.map((item, i) => (
          <spriteText
            text={item.name}
            key={i}
            fontSize={90}
            position={item.pos}
            fontFace={"'Fira Code','Roboto Mono', monospace"}
            color={i % 2 === 0 ? "#FAFF81" : "#E06D06"}
          />
        ))}

        {/* Render Connecting Lines */}
        {connections.map((line, i) => (
          <Line
            key={`line-${i}`}
            points={line}       // Array of Vector3 or [x,y,z]
            color="white"       // Default
            lineWidth={0.5}       // In pixels (default)
            opacity={0.1}
            transparent
          />
        ))}
      </group>
    </>
  );
};

export default Skills;
