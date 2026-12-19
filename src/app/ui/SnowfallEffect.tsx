"use client";

import Snowfall from "react-snowfall";

export default function SnowfallEffect() {
  return (
    <Snowfall
      snowflakeCount={270}
      speed={[0.5, 1.5]}
      wind={[-0.5, 1.1]}
      radius={[0.5, 3.3]}
      color="#ffffff"
      style={{
        position: "fixed",
        width: "100vw",
        height: "100vh",
        zIndex: 50,
        pointerEvents: "none",
      }}
    />
  );
}
