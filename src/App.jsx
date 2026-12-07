import { BrowserRouter, Routes, Route } from "react-router-dom";

import {
  About,
  Contact,
  Experience,
  Feedbacks,
  Hero,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
  Preloader,
  TourSelection,
  CustomCursor,
} from "./components";

import VirtualTour from "./components/VirtualTour";
import MappingCheck from "./components/MappingCheck";
import CinematicBackground from "./components/CinematicBackground";

const Home = () => {
  return (
    <div className="relative z-0 bg-primary min-h-screen overflow-x-hidden w-full">
      <CinematicBackground />
      <Preloader />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Tech />
      <Works />
      <Feedbacks />

      <div className="relative z-0">
        <Contact />
        <StarsCanvas />
      </div>
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <CustomCursor />
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Main Tour Selection Screen */}
        <Route path="/tour" element={<TourSelection />} />

        {/* Individual Tours */}
        <Route path="/tour/penthouse" element={
          <VirtualTour
            cameraGltf="/models/Penthouse/Penthouse Cameras.gltf"
            meshGlb="/models/Penthouse/Penthouse_Mesh.glb"
            panoramasFolder="/panoramas/Penthouse"
          />
        } />

        <Route path="/tour/office" element={
          <VirtualTour
            cameraGltf="/models/ClassicOffice/805_D_Camera.gltf"
            meshGlb="/models/ClassicOffice/805_D_Mesh.glb"
            panoramasFolder="/panoramas/ClassicOffice"
          />
        } />

        <Route path="/mapping-check" element={<MappingCheck />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
