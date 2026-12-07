import React, { useState, useRef, Suspense, useEffect } from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, useTexture, useVideoTexture, Html } from "@react-three/drei";
import * as THREE from "three";

const PanoramaImage = ({ url }) => {
  const texture = useTexture(url);
  texture.encoding = THREE.sRGBEncoding;
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return (
    <mesh scale={[-1, 1, 1]}>
      <sphereGeometry args={[500, 60, 40]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} />
    </mesh>
  );
};

const PanoramaVideo = ({ url }) => {
  const texture = useVideoTexture(url, { muted: true, loop: true, start: true });
  texture.encoding = THREE.sRGBEncoding;
  return (
    <mesh scale={[-1, 1, 1]}>
      <sphereGeometry args={[500, 60, 40]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} />
    </mesh>
  );
};

const Panorama = ({ url }) => {
  const isVideo = url.match(/\.(mp4|webm|mov)$/i);
  return isVideo ? <PanoramaVideo url={url} /> : <PanoramaImage url={url} />;
};

const ZoomHandler = () => {
  const { camera, gl } = useThree();

  useEffect(() => {
    const handleWheel = (e) => {
      e.preventDefault();
      let newFov = camera.fov + (e.deltaY > 0 ? 5 : -5);
      newFov = Math.max(40, Math.min(70, newFov));
      camera.fov = newFov;
      camera.updateProjectionMatrix();
    };

    const domElement = gl.domElement;
    domElement.addEventListener("wheel", handleWheel, { passive: false });
    return () => domElement.removeEventListener("wheel", handleWheel);
  }, [camera, gl]);

  return null;
};

const imageComparisons = [
  {
    title: "M762 Gun Model",
    description: "#Blender #substance",
    beforeImage: "blender_comparisons/before1.jpg",
    afterImage: "blender_comparisons/after1.jpg",
  },
  {
    title: "(Ref)Dragon Booster",
    description: "#Blender #ToonShader",
    beforeImage: "blender_comparisons/before2.jpg",
    afterImage: "blender_comparisons/after2.jpg",
  },
  {
    title: "Interior 360° Render",
    description: "Interior 360° view render in Blender · #Blender #Antigravity",
    beforeImage: "blender_comparisons/Interior_Before.png",
    afterImage: "blender_comparisons/Interior_After.png",
    badge: "AI",
    is360: true,
    beforeOnLeft: true,
    initialCameraPos: [0.068, 0, -0.073],
  },
  {
    title: "WOODEN_WAGON",
    description: "#Blender",
    beforeImage: "blender_comparisons/before4.jpg",
    afterImage: "blender_comparisons/after4.jpg",
  },
];

const projectShowcase1 = [
  {
    title: "Archviz 360° Gallery",
    description: "ARCHITECTURAL BUILDING RENDERS (5 VIEWS)",
    image: "360_gallery/360_1.jpg",
    isGallery: true,
    galleryImages: [
      "360_gallery/360_1.jpg",
      "360_gallery/360_2.jpg",
      "360_gallery/360_3.jpg",
      "360_gallery/360_4.jpg",
      "360_gallery/360_5.jpg",
    ],
  },
  {
    title: "VIP Parking Area",
    description: "HIGH-DETAIL LUXURY CAR BASE PARKING AREA",
    image: "projects/project1.jpg",
  },
  {
    title: "Interior 360° Render",
    description: "Interior 360° view render in Blender · #Blender #Antigravity",
    image: "projects/project2.jpg",
    badge: "AI",
    is360: true,
  },
  {
    title: "AR Lens Effect",
    description: "INTERACTIVE LENS FOR SNAPCHAT",
    image: "projects/project3.jpg",
  },
  {
    title: "Unreal Engine Level",
    description: "OPTIMIZED LEVEL FOR OCULUS QUEST",
    image: "projects/project4.jpg",
  },
];

const projectShowcase2 = [
  {
    title: "Medieval Village",
    description: "LOW-POLY VILLAGE SCENE IN UNITY",
    image: "projects/project5.jpg",
  },
  {
    title: "Robot Concept",
    description: "FUTURISTIC ROBOT MODEL IN BLENDER",
    image: "projects/project6.jpg",
  },
  {
    title: "VR Puzzle Game",
    description: "INTERACTIVE PUZZLE FOR VR",
    image: "projects/project7.jpg",
  },
  {
    title: "Fantasy Creature",
    description: "SCULPTED CREATURE IN ZBRUSH",
    image: "projects/project8.jpg",
  },
];

const projectShowcase3 = [
  {
    title: "Space Station",
    description: "MODULAR SPACE STATION IN UNREAL ENGINE",
    image: "projects/project9.jpg",
  },
  {
    title: "Cyberpunk Street",
    description: "NEON-LIT STREET SCENE IN BLENDER",
    image: "projects/project10.jpg",
  },
  {
    title: "AR Filter",
    description: "CUSTOM AR FILTER FOR INSTAGRAM",
    image: "projects/project11.jpg",
  },
  {
    title: "Animated Character",
    description: "RIGGED CHARACTER WITH ANIMATIONS",
    image: "projects/project12.jpg",
  },
];

const Feedbacks = () => {
  const [sliderPositions, setSliderPositions] = useState(
    imageComparisons.map(() => 50)
  );
  const [activeSection, setActiveSection] = useState("showcase1");
  const [selected360Image, setSelected360Image] = useState(null);
  const [viewMode, setViewMode] = useState("render");
  const containerRefs = useRef([]);

  const handleSliderStart = (index, clientX, isTouch = false) => {
    const container = containerRefs.current[index];
    if (!container) return;

    const handleMove = (moveClientX) => {
      const rect = container.getBoundingClientRect();
      const x = Math.max(0, Math.min(moveClientX - rect.left, rect.width));
      const percentage = (x / rect.width) * 100;

      setSliderPositions((prev) => {
        const newPositions = [...prev];
        newPositions[index] = percentage;
        return newPositions;
      });
    };

    const handleMouseMove = (e) => handleMove(e.clientX);
    const handleTouchMove = (e) => {
      e.preventDefault();
      handleMove(e.touches[0].clientX);
    };

    const handleEnd = () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleEnd);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleEnd);
    };

    if (isTouch) {
      window.addEventListener("touchmove", handleTouchMove, { passive: false });
      window.addEventListener("touchend", handleEnd);
    } else {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleEnd);
    }
  };

  const handleMouseDown = (index, e) => {
    e.preventDefault();
    handleSliderStart(index, e.clientX, false);
  };

  const handleTouchStart = (index, e) => {
    handleSliderStart(index, e.touches[0].clientX, true);
  };

  const openComparison360 = (comparison) => {
    setViewMode("render");
    setSelected360Image({
      beforeImage: comparison.beforeImage,
      afterImage: comparison.afterImage,
      title: comparison.title,
      initialCameraPos: comparison.initialCameraPos,
    });
  };

  const getContent = () => {
    switch (activeSection) {
      case "beforeAfter":
        return imageComparisons.map((comparison, index) => (
          <div
            key={index}
            className="liquid-glass-panel p-5 rounded-[28px] transition-all duration-300"
          >
            <div
              className="relative w-full h-[360px] sm:h-[400px] rounded-2xl overflow-hidden"
              ref={(el) => (containerRefs.current[index] = el)}
            >
              {comparison.badge && (
                <span className="absolute top-3 right-3 z-20 pointer-events-none px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-[#d4a373]/50 text-[#d4a373] font-mono text-[11px] font-semibold uppercase tracking-widest shadow-lg">
                  {comparison.badge}
                </span>
              )}
              {(() => {
                const leftImage = comparison.beforeOnLeft
                  ? comparison.beforeImage
                  : comparison.afterImage;
                const rightImage = comparison.beforeOnLeft
                  ? comparison.afterImage
                  : comparison.beforeImage;

                return (
                  <>
                    <img
                      src={`/images/${rightImage}`}
                      alt={`After ${comparison.title}`}
                      className="absolute inset-0 w-full h-full object-cover cursor-pointer"
                      onClick={() =>
                        comparison.is360
                          ? openComparison360(comparison)
                          : window.open(`/images/${rightImage}`, "_blank")
                      }
                    />
                    <div
                      className="absolute inset-0 overflow-hidden cursor-pointer"
                      style={{
                        clipPath: `inset(0 ${100 - sliderPositions[index]}% 0 0)`,
                      }}
                      onClick={() =>
                        comparison.is360
                          ? openComparison360(comparison)
                          : window.open(`/images/${leftImage}`, "_blank")
                      }
                    >
                      <img
                        src={`/images/${leftImage}`}
                        alt={`Before ${comparison.title}`}
                        className="w-full h-full object-cover"
                        style={{ position: "absolute", top: 0, left: 0 }}
                      />
                    </div>
                  </>
                );
              })()}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-10"
                style={{ left: `${sliderPositions[index]}%` }}
                onMouseDown={(e) => {
                  e.stopPropagation();
                  handleMouseDown(index, e);
                }}
                onTouchStart={(e) => {
                  e.stopPropagation();
                  handleTouchStart(index, e);
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-5 h-10 bg-white rounded-full flex items-center justify-center shadow-md">
                  <div className="w-1 h-5 bg-neutral-800"></div>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 liquid-glass-pill text-white px-3 py-1 rounded-full text-xs font-mono">
                {Math.round(sliderPositions[index])}%
              </div>
              {comparison.is360 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openComparison360(comparison);
                  }}
                  className="absolute bottom-4 right-4 z-20 liquid-glass-pill text-white hover:text-[#d4a373] border border-white/25 hover:border-[#d4a373]/60 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-colors"
                >
                  360° View
                </button>
              )}
            </div>
            <div className="mt-4 px-1">
              <h3 className="font-serif text-xl sm:text-2xl text-white font-medium">
                {comparison.title}
              </h3>
              <p className="font-mono text-xs text-neutral-400 uppercase tracking-widest mt-1">
                {comparison.description}
              </p>
            </div>
          </div>
        ));
      case "showcase1":
        return projectShowcase1.map((project, index) => (
          <div
            key={index}
            className="liquid-glass-panel p-5 rounded-[28px] group transition-all duration-300 hover:border-white/30"
          >
            <div
              className="relative group cursor-pointer h-[360px] sm:h-[400px] rounded-2xl overflow-hidden"
              onClick={() =>
                project.isGallery
                  ? setSelected360Image({
                    images: project.galleryImages,
                    currentIndex: 0,
                  })
                  : project.is360
                    ? setSelected360Image(project.image)
                    : window.open(`/images/${project.image}`, "_blank")
              }
            >
              {project.badge && (
                <span className="absolute top-3 right-3 z-10 pointer-events-none px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-[#d4a373]/50 text-[#d4a373] font-mono text-[11px] font-semibold uppercase tracking-widest shadow-lg">
                  {project.badge}
                </span>
              )}
              <img
                src={`/images/${project.image}`}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {(project.isGallery || project.is360) && (
                <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-14 h-14 rounded-full liquid-glass-pill flex items-center justify-center text-white">
                      <svg
                        className="w-7 h-7"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        ></path>
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        ></path>
                      </svg>
                    </div>
                    <span className="font-mono text-xs uppercase tracking-widest text-white border border-white/20 px-4 py-1.5 rounded-full liquid-glass-pill">
                      CLICK TO VIEW 360°
                    </span>
                  </div>
                </div>
              )}
            </div>
            <div className="mt-4 px-1">
              <h3 className="font-serif text-xl sm:text-2xl text-white font-medium">
                {project.title}
              </h3>
              <p className="font-mono text-xs text-neutral-400 uppercase tracking-widest mt-1">
                {project.description}
              </p>
            </div>
          </div>
        ));
      case "showcase2":
        return projectShowcase2.map((project, index) => (
          <div
            key={index}
            className="liquid-glass-panel p-5 rounded-[28px] group transition-all duration-300 hover:border-white/30"
          >
            <div className="h-[360px] sm:h-[400px] rounded-2xl overflow-hidden cursor-pointer">
              <img
                src={`/images/${project.image}`}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onClick={() => window.open(`/images/${project.image}`, "_blank")}
              />
            </div>
            <div className="mt-4 px-1">
              <h3 className="font-serif text-xl sm:text-2xl text-white font-medium">
                {project.title}
              </h3>
              <p className="font-mono text-xs text-neutral-400 uppercase tracking-widest mt-1">
                {project.description}
              </p>
            </div>
          </div>
        ));
      case "showcase3":
        return projectShowcase3.map((project, index) => (
          <div
            key={index}
            className="liquid-glass-panel p-5 rounded-[28px] group transition-all duration-300 hover:border-white/30"
          >
            <div className="h-[360px] sm:h-[400px] rounded-2xl overflow-hidden cursor-pointer">
              <img
                src={`/images/${project.image}`}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onClick={() => window.open(`/images/${project.image}`, "_blank")}
              />
            </div>
            <div className="mt-4 px-1">
              <h3 className="font-serif text-xl sm:text-2xl text-white font-medium">
                {project.title}
              </h3>
              <p className="font-mono text-xs text-neutral-400 uppercase tracking-widest mt-1">
                {project.description}
              </p>
            </div>
          </div>
        ));
      default:
        return null;
    }
  };

  return (
    <section className="mt-8">
      {/* Section Header & Filter Navigation Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
        <motion.div variants={textVariant()}>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-[1.5px] bg-[#d4a373]" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#d4a373] font-medium">
              06 — GALLERY
            </span>
          </div>

          <h2 className="font-serif text-[34px] leading-tight sm:text-6xl lg:text-7xl text-white font-medium tracking-tight break-words">
            Projects & transformations<span className="text-[#d4a373]">.</span>
          </h2>
        </motion.div>

        {/* Filter Pills */}
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => setActiveSection("showcase1")}
            className={`py-2 px-5 rounded-full font-mono text-xs uppercase tracking-wider font-semibold transition-all ${activeSection === "showcase1"
                ? "bg-[#d4a373] text-black shadow-[0_0_20px_rgba(212,163,115,0.4)]"
                : "liquid-glass-pill text-neutral-400 hover:text-white hover:border-white/30"
              }`}
          >
            Unreal
          </button>
          <button
            onClick={() => setActiveSection("beforeAfter")}
            className={`py-2 px-5 rounded-full font-mono text-xs uppercase tracking-wider font-semibold transition-all ${activeSection === "beforeAfter"
                ? "bg-[#d4a373] text-black shadow-[0_0_20px_rgba(212,163,115,0.4)]"
                : "liquid-glass-pill text-neutral-400 hover:text-white hover:border-white/30"
              }`}
          >
            Blender
          </button>
          <button
            onClick={() => setActiveSection("showcase2")}
            className={`py-2 px-5 rounded-full font-mono text-xs uppercase tracking-wider font-semibold transition-all ${activeSection === "showcase2"
                ? "bg-[#d4a373] text-black shadow-[0_0_20px_rgba(212,163,115,0.4)]"
                : "liquid-glass-pill text-neutral-400 hover:text-white hover:border-white/30"
              }`}
          >
            2D Game
          </button>
          <button
            onClick={() => setActiveSection("showcase3")}
            className={`py-2 px-5 rounded-full font-mono text-xs uppercase tracking-wider font-semibold transition-all ${activeSection === "showcase3"
                ? "bg-[#d4a373] text-black shadow-[0_0_20px_rgba(212,163,115,0.4)]"
                : "liquid-glass-pill text-neutral-400 hover:text-white hover:border-white/30"
              }`}
          >
            3D Game
          </button>
        </div>
      </div>

      {/* Grid of Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">{getContent()}</div>

      {/* 360 Viewer Modal */}
      {selected360Image && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md">
          {/* Top-right controls: single Render/Viewport toggle button + Close button */}
          <div className="absolute top-6 right-6 z-[101] flex items-center gap-3 flex-wrap justify-end">
            {selected360Image.beforeImage && selected360Image.afterImage && (
              <button
                type="button"
                onClick={() =>
                  setViewMode((prev) => (prev === "render" ? "viewport" : "render"))
                }
                title="Switch between Render View and Viewport View"
                className={`liquid-glass-pill px-4 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider font-semibold flex items-center gap-2 border transition-all ${
                  viewMode === "render"
                    ? "border-[#d4a373]/60 text-[#d4a373] hover:bg-[#d4a373] hover:text-black"
                    : "border-white/30 text-white hover:border-[#d4a373]/60 hover:text-[#d4a373]"
                }`}
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                  />
                </svg>
                {viewMode === "render" ? "Render View" : "Viewport View"}
              </button>
            )}

            <button
              onClick={() => setSelected360Image(null)}
              className="text-white hover:text-[#d4a373] liquid-glass-pill rounded-full p-3 transition-transform hover:scale-110"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            </button>
          </div>

          {/* Left Arrow */}
          {selected360Image.images && selected360Image.images.length > 1 && (
            <button
              onClick={() =>
                setSelected360Image((prev) => ({
                  ...prev,
                  currentIndex:
                    (prev.currentIndex - 1 + prev.images.length) %
                    prev.images.length,
                }))
              }
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white hover:text-[#d4a373] z-[101] liquid-glass-pill rounded-full p-3 transition-transform hover:scale-110"
            >
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 19l-7-7 7-7"
                ></path>
              </svg>
            </button>
          )}

          {/* Right Arrow */}
          {selected360Image.images && selected360Image.images.length > 1 && (
            <button
              onClick={() =>
                setSelected360Image((prev) => ({
                  ...prev,
                  currentIndex: (prev.currentIndex + 1) % prev.images.length,
                }))
              }
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white hover:text-[#d4a373] z-[101] liquid-glass-pill rounded-full p-3 transition-transform hover:scale-110"
            >
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5l7 7-7 7"
                ></path>
              </svg>
            </button>
          )}

          {/* Canvas container */}
          <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
            <Canvas
              camera={{
                position: selected360Image.initialCameraPos || [0, 0, 0.1],
                fov: 70,
              }}
            >
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                enableDamping={true}
                dampingFactor={0.05}
                rotateSpeed={-0.5}
              />
              <ZoomHandler />
              <Suspense
                fallback={
                  <Html center>
                    <div className="liquid-glass-pill text-white px-5 py-2 rounded-full font-mono text-xs whitespace-nowrap">
                      Loading 360° View...
                    </div>
                  </Html>
                }
              >
                <Panorama
                  url={`/images/${selected360Image.beforeImage && selected360Image.afterImage
                      ? viewMode === "render"
                        ? selected360Image.afterImage
                        : selected360Image.beforeImage
                      : selected360Image.images
                        ? selected360Image.images[selected360Image.currentIndex]
                        : selected360Image
                    }`}
                />
              </Suspense>
            </Canvas>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
              <div className="liquid-glass-pill text-white px-5 py-2 rounded-full text-xs font-mono tracking-wider backdrop-blur-md">
                Drag to look around · Scroll to zoom
              </div>
              {selected360Image.images && (
                <div className="text-white/60 font-mono text-xs">
                  {selected360Image.currentIndex + 1} /{" "}
                  {selected360Image.images.length}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SectionWrapper(Feedbacks, "");
