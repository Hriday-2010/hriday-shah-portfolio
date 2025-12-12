import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { Cat } from './ui/Cat';
import modelImage from '../assets/images/3d-model.png';
import { useFrame, Canvas } from "@react-three/fiber"; // Import Canvas
import * as THREE from "three";
import { blue } from '../utils';

// 3D Moving Lines Component
const MovingLines = () => {
  const group = useRef();
  // Create a grid of lines
  // We'll just create a series of lines that move up/down or z-axis
  // Let's make vertical lines starting from below image

  useFrame((state) => {
    if (group.current) {
      // Simple subtle rotation or movement
      // group.current.rotation.y += 0.002;
    }
  });

  const lines = new Array(20).fill(0).map((_, i) => {
    const x = (i - 10) * 0.5;
    return (
      <mesh key={i} position={[x, -2, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[0.02, 4, 0.02]} />
        <meshBasicMaterial color="#42A2FD" transparent opacity={0.3} />
      </mesh>
    );
  });

  return <group ref={group} rotation={[0, 0, Math.PI / 6]}>{lines}</group>;
};

// Simplified Lines effect: Just a grid plane that moves?
// User said "3d lines starting below the image".
// Let's do a glowing grid floor?
const GridFloor = ({ progress }) => {
  // Scale from 0 to 1 based on progress
  const s = progress / 100;

  return (
    <group scale={[s, 1, s]}>
      <gridHelper args={[300, 50, 0xffffff, 0x42A2FD]} position={[0, -15, 0]} rotation={[0.2, 0, 0]} />
    </group>
  );
}


export const LoaderWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: #1f1f1f; /* Matched from GlobalStyles */
  /* Assuming dark theme based on previous context ("dark modes", "futuristic"). 
     If theme is light, I might need to adjust or read theme colors. 
     For now going with a neutral dark or potentially reading utils if I could.
     Wait, let me double check utils.js for colors? 
     I'll use a safe dark bg for now, matching the vibe.
  */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  transition: opacity 0.5s ease-out;

  &.finished {
    opacity: 0;
    pointer-events: none;
  }
`;

export const CenterContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  transform: translateY(-18%);
  position: relative;
  width: 100%;
`;

export const ModelImage = styled.img`
  width: 600px; /* Much bigger as requested */
  max-width: 90vw;
  height: auto;
  object-fit: contain;
  z-index: 2;
  
  @media screen and (max-width: 720px) {
    width: 350px;
  }
`;

export const Counter = styled.h1`
  font-family: 'Roboto Mono', monospace; /* Matched primaryFont */
  font-size: 4rem; /* Larger font */
  color: white;
  font-weight: 800;
  margin: 0;
  z-index: 2;
`;

export const LinesContainer = styled.div`
    position: absolute;
    top: 50%; /* Start from middle/below image */
    left: 0;
    width: 100%;
    height: 50%;
    z-index: 1;
    opacity: 0.5;
    pointer-events: none;
`;

export const BottomCatWrapper = styled.div`
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  padding-bottom: 0.8rem; /* Match Navbar padding-bottom effectively */
  /* The navbar is fixed bottom with some padding. I need to replicate that placement. 
     Navbar typically has transform translateX(-50%) and bottom: something or just padding.
     Let's put it there.
  */
  margin-bottom: 2rem; /* Navbar margin/padding estimation */
  
  /* Cat size constraint if needed */
  width: 100px; 
  height: 100px;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  z-index: 3;
`;

export const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          if (onComplete) setTimeout(onComplete, 500); // Wait a bit before unmounting
          return 100;
        }
        // Random increment for "real" feel
        return Math.min(prev + Math.floor(Math.random() * 5) + 1, 100);
      });
    }, 50); // Speed control

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <LoaderWrapper className={progress === 100 ? "finished" : ""}>
      {/* 3D Lines Effect - Full Screen Background */}
      <LinesContainer>
        <Canvas camera={{ position: [0, 5, 10], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <GridFloor progress={progress} />
        </Canvas>
      </LinesContainer>

      <CenterContent>
        <ModelImage src={modelImage} alt="Loading Model" />
        <Counter>{progress}%</Counter>
      </CenterContent>

      <BottomCatWrapper>
        <Cat />
      </BottomCatWrapper>
    </LoaderWrapper>
  );
};
