import React, { useState, useEffect } from "react";

/**
 * DeepSeek Harness gradient background.
 * Pure React + CSS: scattered moving ambient orbs, subtle tech grid, and tactile film grain noise.
 * Zero WebGL, zero canvas, zero runtime overhead.
 */
export const BACKGROUND_THEMES = {
  default: {
    base: "#070406",
    orb1: "radial-gradient(circle, rgba(255, 170, 198, 0.22) 0%, rgba(228, 42, 62, 0.16) 32%, rgba(70, 10, 24, 0.28) 60%, transparent 75%)",
    orb2: "radial-gradient(circle, rgba(255, 246, 248, 0.18) 0%, rgba(255, 170, 198, 0.10) 45%, transparent 72%)",
    orb3: "radial-gradient(circle, rgba(228, 42, 62, 0.10) 0%, rgba(38, 8, 16, 0.45) 45%, transparent 75%)",
    orb4: "radial-gradient(ellipse, rgba(140, 18, 36, 0.14) 0%, rgba(38, 8, 16, 0.35) 50%, transparent 75%)",
    grid: "rgba(255, 255, 255, 0.016)",
    vignette: "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(7, 4, 6, 0.72) 100%)",
  },
  ayanami: {
    base: "#06070c",
    orb1: "radial-gradient(circle, rgba(243, 73, 81, 0.22) 0%, rgba(122, 162, 247, 0.16) 32%, rgba(28, 38, 66, 0.28) 60%, transparent 75%)",
    orb2: "radial-gradient(circle, rgba(226, 232, 255, 0.20) 0%, rgba(122, 162, 247, 0.10) 45%, transparent 72%)",
    orb3: "radial-gradient(circle, rgba(122, 162, 247, 0.12) 0%, rgba(16, 22, 42, 0.45) 45%, transparent 75%)",
    orb4: "radial-gradient(ellipse, rgba(243, 73, 81, 0.14) 0%, rgba(38, 14, 24, 0.35) 50%, transparent 75%)",
    grid: "rgba(226, 232, 255, 0.018)",
    vignette: "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(6, 7, 12, 0.72) 100%)",
  },
  nier: {
    base: "#07090b",
    orb1: "radial-gradient(circle, rgba(166, 186, 149, 0.22) 0%, rgba(95, 113, 99, 0.18) 32%, rgba(50, 54, 81, 0.32) 60%, transparent 75%)",
    orb2: "radial-gradient(circle, rgba(195, 215, 213, 0.20) 0%, rgba(166, 186, 149, 0.10) 45%, transparent 72%)",
    orb3: "radial-gradient(circle, rgba(95, 113, 99, 0.14) 0%, rgba(50, 54, 81, 0.42) 45%, transparent 75%)",
    orb4: "radial-gradient(ellipse, rgba(166, 186, 149, 0.12) 0%, rgba(50, 54, 81, 0.35) 50%, transparent 75%)",
    grid: "rgba(195, 215, 213, 0.018)",
    vignette: "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(7, 9, 11, 0.72) 100%)",
  },
};

// Switch active background theme here: "default" | "ayanami" | "nier"
export const ACTIVE_THEME = "ayanami";

export default function HarnessBackground({ visible: propVisible = true, theme = ACTIVE_THEME }) {
  const palette = BACKGROUND_THEMES[theme] || BACKGROUND_THEMES.default;
  const [visible, setVisible] = useState(propVisible);

  useEffect(() => {
    setVisible(propVisible);
  }, [propVisible]);

  useEffect(() => {
    const handleShow = () => setVisible(true);
    window.addEventListener("show-harness-bg", handleShow);
    return () => window.removeEventListener("show-harness-bg", handleShow);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
        background: palette.base,
      }}
    >
      <div
        data-harness-glow
        style={{
          position: "absolute",
          inset: 0,
          opacity: visible ? 1 : 0,
          transition: "opacity 1200ms cubic-bezier(0.16, 1, 0.3, 1)",
          willChange: "opacity",
        }}
      >
      <style>{`
        @keyframes harness-orb-1 {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(-35px, 28px, 0) scale(1.08);
          }
        }
        @keyframes harness-orb-2 {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(28px, -32px, 0) scale(0.94);
          }
        }
        @keyframes harness-orb-3 {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1);
            opacity: 0.16;
          }
          50% {
            transform: translate3d(-18px, -15px, 0) scale(1.14);
            opacity: 0.24;
          }
        }
        @keyframes harness-orb-4 {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(40px, -20px, 0) scale(1.05);
          }
        }
      `}</style>

      {/* Scattered Orb 1: Primary Coral-Red & Periwinkle Halo (Top-Right) */}
      <div
        style={{
          position: "absolute",
          top: "-12%",
          right: "-8%",
          width: "65vw",
          height: "65vw",
          maxWidth: "920px",
          maxHeight: "920px",
          borderRadius: "50%",
          background: palette.orb1,
          filter: "blur(65px)",
          animation: "harness-orb-1 22s ease-in-out infinite",
          willChange: "transform",
        }}
      />

      {/* Scattered Orb 2: Luminous Ice-White Peak Highlight (Upper Right Center) */}
      <div
        style={{
          position: "absolute",
          top: "16%",
          right: "14%",
          width: "28vw",
          height: "28vw",
          maxWidth: "420px",
          maxHeight: "420px",
          borderRadius: "50%",
          background: palette.orb2,
          filter: "blur(45px)",
          animation: "harness-orb-3 17s ease-in-out infinite",
          willChange: "transform, opacity",
        }}
      />

      {/* Scattered Orb 3: Deep Periwinkle & Midnight Shadow (Mid Left / Center) */}
      <div
        style={{
          position: "absolute",
          top: "28%",
          left: "-10%",
          width: "55vw",
          height: "55vw",
          maxWidth: "780px",
          maxHeight: "780px",
          borderRadius: "50%",
          background: palette.orb3,
          filter: "blur(80px)",
          animation: "harness-orb-2 26s ease-in-out infinite",
          willChange: "transform",
        }}
      />

      {/* Scattered Orb 4: Subtle Ambient Coral Pool (Bottom Center / Right) */}
      <div
        style={{
          position: "absolute",
          bottom: "-15%",
          left: "30%",
          width: "50vw",
          height: "45vw",
          maxWidth: "700px",
          maxHeight: "650px",
          borderRadius: "50%",
          background: palette.orb4,
          filter: "blur(75px)",
          animation: "harness-orb-4 28s ease-in-out infinite",
          willChange: "transform",
        }}
      />

      {/* DeepSeek Harness Orthogonal Tech Grid Matrix */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(to right, ${palette.grid} 1px, transparent 1px), linear-gradient(to bottom, ${palette.grid} 1px, transparent 1px)`,
          backgroundSize: "72px 72px",
          opacity: 0.85,
        }}
      />

      {/* Soft Perimeter Vignette for Contrast & Focus */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: palette.vignette,
        }}
      />
      </div>
    </div>
  );
}
