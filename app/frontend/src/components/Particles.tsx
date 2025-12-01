import React from "react";

const Particles: React.FC = () => {
  return (
    <div className="particle-wrapper">
      {Array.from({ length: 120 }).map((_, i) => (
        <span
          key={i}
          className="particle"
          style={{
            left: Math.random() * 100 + "%",
            animationDuration: 3 + Math.random() * 7 + "s",
            animationDelay: Math.random() * 5 + "s",
          }}
        ></span>
      ))}
    </div>
  );
};

export default Particles;
