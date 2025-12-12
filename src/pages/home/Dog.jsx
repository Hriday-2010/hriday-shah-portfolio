import { OrbitControls } from "@react-three/drei";
import { useFrame, useLoader } from "@react-three/fiber";
import { useRef } from "react";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import dog from "../../assets/3d/dog3.glb";
import { useIsMobile } from "../../hooks";

const Dog = () => {
  const { isMobile } = useIsMobile();
  const gltf = useLoader(GLTFLoader, dog);
  const ref = useRef();
  useFrame(() => {
    ref.current.rotation.y += 0.002;
  });
  return (
    <>
      {/* Cinematic Lighting Setup */}
      {/* 1. Low ambient light for base visibility */}
      <ambientLight intensity={0.4} />

      {/* 2. Key Light (Main Source) - Wam sunlight feel from top-right */}
      <spotLight
        position={[10, 10, 10]}
        angle={0.15}
        penumbra={1}
        intensity={2}
        castShadow
      />

      {/* 3. Rim Light (Back Light) - Cool blue tone to separate from background and make edges pop */}
      <spotLight
        position={[-10, 10, -10]}
        angle={0.5}
        penumbra={1}
        intensity={3}
        color="#88b1ff"
      />

      {/* 4. Fill Light - Soft light to fill shadows */}
      <spotLight
        position={[-5, 0, 5]}
        intensity={1}
        color="#ffccaa" // Slight warm fill
      />

      {/* Existing point light accent if needed, tweaked for subtle glow */}
      <pointLight color={"#ff0055"} position={[0, 1, 2]} intensity={0.8} distance={3} />

      {isMobile ? null : <OrbitControls enableZoom={false} enablePan={false} />}
      <primitive object={gltf.scene} scale={isMobile ? 3 : 5.5} ref={ref} />
    </>
  );
};

export default Dog;
