import React from "react";

export default function GlowBackground() {
  return (
    <div className="fixed inset-0 -z-10 w-full h-full overflow-hidden bg-[#0F0F1A]">
      {/* Grid Overlay */}
      <div className="absolute inset-0 tech-grid opacity-30"></div>
      
      {/* Ambient Glow Blobs */}
      <div className="absolute top-[10%] -left-[10%] w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-brand-purple/15 blur-[80px] md:blur-[130px] blob-float pointer-events-none"></div>
      <div className="absolute bottom-[20%] -right-[10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-brand-highlight/10 blur-[80px] md:blur-[120px] blob-float-reverse pointer-events-none"></div>
      <div className="absolute top-[50%] left-[40%] w-[250px] md:w-[400px] h-[250px] md:h-[400px] rounded-full bg-brand-purple/8 blur-[80px] md:blur-[100px] blob-float pointer-events-none"></div>
    </div>
  );
}
