import { Html, useProgress } from "@react-three/drei";

const CanvasLoader = () => {
  const { progress } = useProgress();
  return (
    <Html
      as="div"
      center
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <div className="liquid-glass-pill px-5 py-3 rounded-full flex items-center gap-3">
        <span className="w-3 h-3 rounded-full border-2 border-white/20 border-t-[#d4a373] animate-spin" />
        <p className="font-mono text-xs tracking-widest text-[#e0a96d] m-0">
          {progress.toFixed(0)}%
        </p>
      </div>
    </Html>
  );
};

export default CanvasLoader;
