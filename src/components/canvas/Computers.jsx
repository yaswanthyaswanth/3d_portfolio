import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF, Environment } from "@react-three/drei";
import { EffectComposer, Bloom, Noise, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

import CanvasLoader from "../Loader";

class CanvasErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    console.warn("WebGL Canvas crashed. Hiding to prevent full page white screen.", error);
  }
  render() {
    if (this.state.hasError) {
      return null; // Fallback: hide the 3D model instead of crashing the app
    }
    return this.props.children;
  }
}

const Computers = ({ isMobile }) => {
  const computer = useGLTF("./desktop_pc/scene.gltf");
  const pivotRef = useRef(null);

  const scale = isMobile ? 0.62 : 0.65;
  const basePosition = isMobile ? [0, -2.8, -1.0] : [2.2, -4.3, -4.0];
  const baseRotation = [-0.01, -0.4, -0.05];

  // Compute the character's heart/chest center in local space so rotation pivots there
  // while keeping the exact same initial world placement on screen.
  const { centerOffset, pivotWorldPos } = useMemo(() => {
    if (!computer.scene) {
      return { centerOffset: [0, 0, 0], pivotWorldPos: basePosition };
    }
    const box = new THREE.Box3().setFromObject(computer.scene);
    const center = box.getCenter(new THREE.Vector3());
    const euler = new THREE.Euler(...baseRotation);
    const rotatedCenter = center.clone().multiplyScalar(scale).applyEuler(euler);
    return {
      centerOffset: [-center.x, -center.y, -center.z],
      pivotWorldPos: [
        basePosition[0] + rotatedCenter.x,
        basePosition[1] + rotatedCenter.y,
        basePosition[2] + rotatedCenter.z,
      ],
    };
  }, [computer.scene, isMobile]);

  useFrame((_, delta) => {
    if (pivotRef.current) {
      pivotRef.current.rotation.y += delta * 0.25;
    }
  });

  useEffect(() => {
    if (computer.scene) {
      computer.scene.traverse((child) => {
        if (child.isMesh && child.material) {
          // Fix for character hair/transparency sorting issues
          // GLTF often exports hair as transparent = true, which causes depth sorting bugs in WebGL
          if (child.material.transparent) {
            child.material.transparent = false;
            child.material.alphaTest = 0.5; // Discard pixels below 0.5 alpha
            child.material.depthWrite = true;
            child.material.needsUpdate = true;
          }
        }
      });
    }
  }, [computer.scene]);

  return (
    <mesh>
      {/* Realistic lighting setup for character models */}
      <hemisphereLight intensity={0.5} skyColor="#ffffff" groundColor="#444444" />
      <ambientLight intensity={0.5} color="#ffffff" />
      <directionalLight
        position={[10, 20, 10]}
        intensity={1.2}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight
        position={[-10, -10, -10]}
        intensity={0.5}
        color="#8aaae5"
      />

      <group
        ref={pivotRef}
        position={pivotWorldPos}
        rotation={baseRotation}
        scale={scale}
      >
        <primitive object={computer.scene} position={centerOffset} />
      </group>
    </mesh>
  );
};

const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 639px)");
    setIsMobile(mediaQuery.matches);

    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", handleMediaQueryChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <CanvasErrorBoundary>
        <Canvas
          frameloop='always' // required for animated noise
          shadows={!isMobile}
          dpr={isMobile ? 1 : [1, 2]}
          camera={{ position: [20, 3, 5], fov: 25 }}
          gl={{
            preserveDrawingBuffer: false,
            alpha: true,
            antialias: false, // Turn off MSAA for postprocessing
            powerPreference: "high-performance"
          }}
          className="touch-pinch-zoom"
        >
          <Suspense fallback={<CanvasLoader />}>
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              maxPolarAngle={Math.PI / 2}
              minPolarAngle={Math.PI / 2}
              minDistance={10}
              maxDistance={50}
              autoRotate={false}
            />
            <Computers isMobile={isMobile} />

          </Suspense>
          <Preload all />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
};

export default ComputersCanvas;