"use client";

import { useEffect, useState } from "react";

export default function Intro() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 50) {
        setHide(true);
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (hide) return null;

  return (
    <section
      style={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "radial-gradient(circle at center, #1e293b, #020617)",
      }}
    >
      <h1
        style={{
          fontSize: "48px",
          letterSpacing: "2px",
          textShadow: "0 0 20px rgba(99,102,241,0.6)",
        }}
      >
        CINEMAD
      </h1>
    </section>
  );
}
