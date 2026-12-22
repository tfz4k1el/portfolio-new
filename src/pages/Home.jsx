import React, { useEffect, useRef, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import SwarmRebuildLoader from "../components/SwarmRebuildLoader";

const README_TAGS = [
  { label: "Figma", color: "#f34951" },
  { label: "After Effects", color: "#7aa2f7" },
  { label: "React", color: "#7dcfff" },
  { label: "TypeScript", color: "#7aa2f7" },
  { label: "Kotlin", color: "#bb9af7" },
  { label: "Java", color: "#e0af68" },
  { label: "Arch Linux", color: "#7aa2f7" },
  { label: "Hyprland", color: "#9ece6a" },
  { label: "Neovim", color: "#9ece6a" },
];

function StackIcon({ label, color }) {
  const props = {
    width: 14,
    height: 14,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true,
    style: { flexShrink: 0, display: "block" },
  };

  switch (label) {
    case "Figma":
      return (
        <svg {...props}>
          <path
            fill={color}
            d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"
          />
        </svg>
      );
    case "After Effects":
      return (
        <svg {...props}>
          <rect x="1.5" y="1.5" width="21" height="21" rx="4" stroke={color} strokeWidth="2" />
          <path
            fill={color}
            fillRule="evenodd"
            d="M5.1 16.5L7.6 7.8h1.5l2.5 8.7H9.8l-.5-2H7.4l-.5 2H5.1zm2.6-3.4H9l-.65-2.8-.65 2.8zm7.9-2.9c-1.8 0-3 1.3-3 3.2 0 2 1.2 3.2 3.1 3.2 1.2 0 2.1-.4 2.7-1.1l-1-1c-.4.4-.9.7-1.6.7-.9 0-1.5-.5-1.6-1.4h4.2v-.6c0-1.9-1-3-2.8-3zm-1.4 2.6c.2-.8.6-1.3 1.4-1.3.7 0 1.2.5 1.3 1.3h-2.7z"
          />
        </svg>
      );
    case "React":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2.1" fill={color} />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke={color} strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke={color} strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke={color} strokeWidth="1.5" transform="rotate(120 12 12)" />
        </svg>
      );
    case "TypeScript":
      return (
        <svg {...props}>
          <path
            fill={color}
            d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63c.503.345 1.028.606 1.576.783.549.177 1.082.265 1.599.265.32 0 .604-.03.854-.091.249-.061.46-.148.634-.263.173-.114.306-.255.398-.422a1.1 1.1 0 0 0 .139-.55c0-.213-.059-.402-.175-.568a1.946 1.946 0 0 0-.491-.468 4.745 4.745 0 0 0-.752-.41 18.85 18.85 0 0 0-.968-.407c-.456-.193-.862-.4-1.218-.621a3.853 3.853 0 0 1-.91-.753 2.976 2.976 0 0 1-.57-.948 3.553 3.553 0 0 1-.198-1.224c0-.616.121-1.147.363-1.593a3.09 3.09 0 0 1 .983-1.081c.414-.28.9-.485 1.458-.617.558-.131 1.158-.197 1.801-.197zm-10.22 2.416v10.084H8.62V12.166H5.268v-2.25h9.254v2.25z"
          />
        </svg>
      );
    case "Kotlin":
      return (
        <svg {...props}>
          <path fill={color} d="M24 24H0V0h24L12 12Z" />
        </svg>
      );
    case "Java":
      return (
        <svg {...props}>
          <path
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M5 10h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5v-5ZM9 3c0 1.5-1.5 2-1.5 3.5M13 2.5c0 1.5-1.5 2-1.5 3.5M4 22h14"
          />
        </svg>
      );
    case "Arch Linux":
      return (
        <svg {...props}>
          <path
            fill={color}
            d="M12 0c-1.06 2.6-1.7 4.3-2.88 6.82.72.76 1.61 1.65 3.05 2.66-1.55-.64-2.61-1.28-3.4-1.95C7.26 10.67 4.88 15.17 0 24c3.92-2.26 6.96-3.65 9.79-4.18-.12-.52-.19-1.08-.18-1.66l.01-.12c.06-2.48 1.35-4.38 2.88-4.25 1.53.13 2.72 2.24 2.66 4.72-.01.47-.07.92-.16 1.34 2.8.55 5.81 1.94 9.01 4.15-.67-1.24-1.27-2.36-1.84-3.42-.9-.7-1.84-1.61-3.75-2.6 1.31.34 2.25.73 2.98 1.18C15.61 8.43 15.15 7.01 12 0z"
          />
        </svg>
      );
    case "Hyprland":
      return (
        <svg {...props}>
          <path
            fill={color}
            d="M4.2 3.5C3.1 6.4 3.4 9.9 5 12.6c1.1 1.8 2.6 3.1 4.4 4.1-1.5.2-3-.2-4.3-1.1 1.1 2.7 3.8 4.9 7 4.9 1.7 0 3.3-.6 4.6-1.6-.6 1-1.5 1.8-2.6 2.3 3-.2 5.7-2.3 6.5-5.3.7-2.6.1-5.5-1.5-7.7-.6 1.4-1.6 2.6-2.9 3.4 1-1.8 1.1-4 .2-5.9-.8-1.7-2.2-3-3.9-3.7.7 1.3.9 2.9.4 4.4-.5-1.6-1.7-3-3.3-3.7-1.4-.6-3.1-.6-4.5.1.8.8 1.3 1.8 1.4 2.9-1-1-2.1-1.6-3.3-2.2z"
          />
        </svg>
      );
    case "Neovim":
      return (
        <svg {...props}>
          <path
            fill={color}
            d="M2.214 5.182L7.756 0v24l-5.542-5.17V5.182zm19.572 0L16.244 0v24l5.542-5.17V5.182zM7.756 0l8.488 14.304V24L7.756 9.696V0z"
          />
        </svg>
      );
    default:
      return null;
  }
}

// ============================================================================
// RESUME LINK CONFIGURATION
// Paste your Google Drive link between the quotes below:
// Example: export const RESUME_DRIVE_URL = "https://drive.google.com/file/d/YOUR_DRIVE_ID/view";
// If left empty (""), clicking the RESUME button opens the generated PDF resume (/Hafiz_Yoosuf_Resume.pdf).
// ============================================================================
export const RESUME_DRIVE_URL = "https://drive.google.com/file/d/12jdElhAiJOepG8P84qi3hAqtCrCVo-om/view?usp=sharing";

// ============================================================================
// PROJECT PHII LINK CONFIGURATION
// ============================================================================
export const PHII_PROJECT_URL = "https://phii-topaz.vercel.app/";

function HomeMediaCard({ isVideo, src, alt, extra, onLoadedMetadata }) {
  const isInfinity = src && src.includes("Infinity");
  return (
    <div
      data-card
      {...(extra ? { "data-card-extra": "" } : {})}
      style={{
        width: "387px",
        aspectRatio: "16/9",
        background: isInfinity ? "#0a0608" : "transparent",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {isVideo ? (
        <video
          data-main-video
          src={src}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          onLoadedMetadata={onLoadedMetadata}
          style={{
            width: "100%",
            height: "100%",
            objectFit: isInfinity ? "contain" : "cover",
            display: "block",
            willChange: "transform",
            transform: "translateZ(0)",
          }}
        />
      ) : (
        <img
          src={src}
          alt={alt}
          decoding="async"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      )}
    </div>
  );
}

// Module-level persistent flag across client-side router navigation
// Resets automatically on full page refresh or fresh visit
let hasInitialRebuildFinished = false;

export default function Home({ onShowBg }) {
  const navigate = useNavigate();

  const containerRef = useRef(null);
  const pageRef = useRef(null);
  const panelRef = useRef(null);
  const tooltipRef = useRef(null);
  const socialsRef = useRef(null);
  const socialsWrapRef = useRef(null);
  const blogNoteRef = useRef(null);

  const [socialsOpen, setSocialsOpen] = useState(false);
  const [blogOpen, setBlogOpen] = useState(false);

  // Preloader state
  const [loadingPercent, setLoadingPercent] = useState(hasInitialRebuildFinished ? 100 : 0);
  const [isLoaded, setIsLoaded] = useState(hasInitialRebuildFinished);
  const [swarmActive, setSwarmActive] = useState(false);

  // Drift loop animation references
  const clockRef = useRef(0);
  const lastTsRef = useRef(null);
  const hoveringRef = useRef(!hasInitialRebuildFinished); // Locked in expanded state only on first visit/refresh
  const isRealHoverRef = useRef(false); // Tracks actual mouse hover
  const rafRef = useRef(null);
  const maxShiftRef = useRef([0, 0, 0, 0]);
  const isCollapsingRef = useRef(false);
  const hasCollapsedRef = useRef(hasInitialRebuildFinished);

  // Seeded drift parameters - calibrated for smooth, gentle, subtle drift
  const paramsRef = useRef([
    { amplitude: 22 + 0.137 * 18, period: 8000 + 0.642 * 5000, phase: 0.871 * Math.PI * 2 },
    { amplitude: 22 + 0.642 * 18, period: 8000 + 0.318 * 5000, phase: 0.137 * Math.PI * 2 },
    { amplitude: 22 + 0.318 * 18, period: 8000 + 0.871 * 5000, phase: 0.642 * Math.PI * 2 },
    { amplitude: 22 + 0.871 * 18, period: 8000 + 0.137 * 5000, phase: 0.318 * Math.PI * 2 },
  ]);

  const strips = useCallback(() => {
    const root = containerRef.current;
    if (!root) return [];
    return [0, 1, 2, 3].map((i) => root.querySelector(`[data-strip="${i}"]`));
  }, []);

  const measure = useCallback(() => {
    const root = containerRef.current;
    if (!root) return;
    maxShiftRef.current = [0, 1, 2, 3].map((i) => {
      const strip = root.querySelector(`[data-strip="${i}"]`);
      if (!strip || !strip.parentElement) return Infinity;
      return Math.max(0, (strip.scrollWidth - strip.parentElement.clientWidth) / 2);
    });
  }, []);

  const driftX = useCallback((i) => {
    const p = paramsRef.current[i];
    if (!p) return 0;
    const m = maxShiftRef.current[i] ?? Infinity;
    const amp = Math.min(p.amplitude, isFinite(m) && m > 0 ? m : p.amplitude);
    return amp * Math.sin((clockRef.current / p.period) * Math.PI * 2 + p.phase);
  }, []);

  const startLoop = useCallback(() => {
    lastTsRef.current = null;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const step = (ts) => {
      if (hoveringRef.current) {
        rafRef.current = null;
        return;
      }
      if (lastTsRef.current == null) lastTsRef.current = ts;
      clockRef.current += ts - lastTsRef.current;
      lastTsRef.current = ts;

      const stripElements = strips();
      stripElements.forEach((el, i) => {
        if (el) el.style.transform = `translate3d(${driftX(i).toFixed(2)}px, 0, 0)`;
      });
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
  }, [strips, driftX]);

  // Staging Pipeline: Preload assets, wait for fonts, fetch real Last.fm track
  useEffect(() => {
    if (hasInitialRebuildFinished) {
      // Re-visiting from /projects, /wordle, etc.
      // Skip staging pipeline and swarm rebuild, directly show background and start drift loop
      onShowBg?.();
      window.dispatchEvent(new CustomEvent("show-harness-bg"));
      measure();
      startLoop();
      return;
    }

    let cancelled = false;
    const imageUrls = [
      "/assets/projects/ui/Noveo.webp",
      "/assets/projects/ui/Vire.webp",
      "/assets/projects/ui/asmitha.webp",
      "/assets/projects/ui/nxhuman.webp",
    ];

    const preloadImg = (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = resolve;
        img.src = src;
        if (img.complete) resolve();
      });

    const runStaging = async () => {
      setLoadingPercent(30);
      const fontPromise = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
      const imagePromises = Promise.all(imageUrls.map(preloadImg));

      Promise.all([imagePromises, fontPromise]).then(() => {
        if (!cancelled) setLoadingPercent(75);
      });

      await Promise.allSettled([imagePromises, fontPromise]);
      if (cancelled) return;

      setLoadingPercent(100);
      // Ensure React commits DOM nodes, then mount swarm rebuild loader
      // Preloader remains visible until SwarmRebuildLoader signals onReady (zero-flash hand-off)
      setTimeout(() => {
        if (!cancelled) {
          setSwarmActive(true);
        }
      }, 50);
    };

    runStaging();

    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) {
        setLoadingPercent(100);
        setIsLoaded(true);
        setSwarmActive(true);
      }
    }, 2000);

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
    };
  }, []);

  // Performance-optimised IntersectionObserver for videos:
  // Pauses hidden or off-screen videos so only visible videos consume GPU decode bandwidth
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !("IntersectionObserver" in window)) return;

    const vids = Array.from(container.querySelectorAll("video"));
    vids.forEach((v) => {
      v.muted = true;
      if (!isLoaded || swarmActive) {
        v.pause();
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target;
          if (entry.isIntersecting && !document.hidden && !swarmActive && isLoaded) {
            vid.play().catch(() => { });
          } else if (!entry.isIntersecting) {
            vid.pause();
          }
        });
      },
      { root: container, threshold: 0.1 }
    );

    vids.forEach((v) => observer.observe(v));

    const onVisibility = () => {
      if (document.hidden) {
        vids.forEach((v) => v.pause());
      } else if (!swarmActive && isLoaded) {
        vids.forEach((v) => {
          const rect = v.getBoundingClientRect();
          if (rect.right > 0 && rect.left < window.innerWidth && rect.bottom > 0 && rect.top < window.innerHeight) {
            v.play().catch(() => { });
          }
        });
      }
    };

    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [swarmActive, isLoaded]);

  // Initialize observers and event listeners (drift loop held paused during expanded staging)
  useEffect(() => {
    measure();
    const onResize = () => measure();
    window.addEventListener("resize", onResize);

    let ro;
    if (window.ResizeObserver && containerRef.current) {
      ro = new ResizeObserver(() => {
        if (!isCollapsingRef.current) {
          measure();
        }
      });
      ro.observe(containerRef.current);
      const s0 = containerRef.current.querySelector('[data-strip="0"]');
      if (s0) ro.observe(s0);
    }
    const tMeasure = setTimeout(() => measure(), 300);

    const onDocClick = (e) => {
      if (socialsOpen && socialsWrapRef.current && !socialsWrapRef.current.contains(e.target)) {
        setSocialsOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("click", onDocClick);
      if (ro) ro.disconnect();
      clearTimeout(tMeasure);
    };
  }, [measure, socialsOpen]);

  // Hand-off triggered when the swarm rebuild completes:
  // Step 1: Unmount swarm overlay cleanly
  const handleSwarmComplete = useCallback(() => {
    setSwarmActive(false);
  }, []);

  // Step 2: Trigger smooth collapse of the drift panel ONLY AFTER the swarm overlay has fully unmounted
  useEffect(() => {
    if (!swarmActive && isLoaded && !hasCollapsedRef.current) {
      hasCollapsedRef.current = true;

      // Double requestAnimationFrame + 80ms buffer ensures:
      // a) React has completely unmounted SwarmRebuildLoader
      // b) Browser has painted clean frames with zero overlay overhead
      // c) AudioContext closing and garbage collection are completely idle
      let timerId;
      const raf1 = requestAnimationFrame(() => {
        const raf2 = requestAnimationFrame(() => {
          timerId = setTimeout(() => {
            if (panelRef.current && window.innerWidth > 900) {
              isCollapsingRef.current = true;
              panelRef.current.style.willChange = "width, max-width";
              panelRef.current.style.transition = "width 900ms cubic-bezier(0.16, 1, 0.3, 1), max-width 900ms cubic-bezier(0.16, 1, 0.3, 1)";
              panelRef.current.style.width = "486px";
              panelRef.current.style.maxWidth = "48vw";
            }

            strips().forEach((el) => {
              if (el) el.style.transition = "none";
            });

            // Start drift loop immediately when collapse begins
            isRealHoverRef.current = false;
            hoveringRef.current = false;
            measure();
            startLoop();

            // Resume all background videos smoothly once swarm rebuild overlay is completely unmounted
            if (containerRef.current) {
              const vids = containerRef.current.querySelectorAll("video");
              vids.forEach((v) => {
                v.muted = true;
                v.play().catch(() => {});
              });
            }

            // Once the collapse transition finishes (950ms):
            setTimeout(() => {
              isCollapsingRef.current = false;
              hasInitialRebuildFinished = true;
              if (panelRef.current) {
                panelRef.current.style.willChange = "auto";
              }
              measure();
              // After collapse is done: fade in background gradient
              onShowBg?.();
              window.dispatchEvent(new CustomEvent("show-harness-bg"));
            }, 950);
          }, 80);
        });
      });

      return () => {
        cancelAnimationFrame(raf1);
        if (timerId) clearTimeout(timerId);
      };
    }
  }, [swarmActive, isLoaded, measure, startLoop, strips, onShowBg]);

  // Hover handlers for drifting panel
  const handleEnter = (e) => {
    if (isCollapsingRef.current || !hasInitialRebuildFinished) return;
    isRealHoverRef.current = true;
    hoveringRef.current = true;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const t = tooltipRef.current;
    if (t) {
      if (e && e.clientX != null) {
        t.style.transform = `translate(${e.clientX + 18}px, ${e.clientY + 18}px)`;
      }
      t.style.opacity = "1";
    }

    if (panelRef.current && window.innerWidth > 900) {
      const s = strips()[0];
      panelRef.current.style.width = (s ? s.scrollWidth : 784) + "px";
      panelRef.current.style.maxWidth = "70vw";
    }

    strips().forEach((el, i) => {
      if (!el) return;
      const x = driftX(i);
      el.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      void el.offsetWidth;
      el.style.transition = "transform 900ms cubic-bezier(0.16, 1, 0.3, 1)";
      el.style.transform = "translate3d(0px, 0, 0)";
    });
  };

  const handleLeave = () => {
    isRealHoverRef.current = false;
    hoveringRef.current = false;
    if (tooltipRef.current) tooltipRef.current.style.opacity = "0";

    if (panelRef.current && window.innerWidth > 900) {
      panelRef.current.style.width = "486px";
      panelRef.current.style.maxWidth = "48vw";
    }

    strips().forEach((el) => {
      if (el) el.style.transition = "none";
    });

    setTimeout(() => measure(), 950);
    startLoop();
  };

  const handleMove = (e) => {
    const t = tooltipRef.current;
    if (!t) return;
    t.style.transform = `translate(${e.clientX + 18}px, ${e.clientY + 18}px)`;
  };

  const goToProjects = () => {
    navigate("/projects");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      goToProjects();
    }
  };

  const handleVideoMetadata = (e) => {
    e.currentTarget.muted = true;
    e.currentTarget.pause();
  };

  return (
    <div
      data-screen-label="Portfolio"
      data-el="page"
      ref={pageRef}
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        overflow: "hidden",
        background: "transparent",
        display: "flex",
        flexDirection: "row",
        gap: "10px",
        padding: "0 32px",
        alignItems: "stretch",
        fontFamily: "'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        color: "#ffffff",
      }}
    >
      {/* MINIMALIST DARK LOADER */}
      <div
        data-main-loader
        className={isLoaded ? "is-hidden" : ""}
        aria-live="polite"
        aria-label="Loading"
      >
        <div data-main-loader-inner>
          <div data-main-loader-heading>
            <span>Loading</span>
            <span data-main-loader-percent>{loadingPercent}%</span>
          </div>
          <div
            data-main-loader-track
            role="progressbar"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={loadingPercent}
          >
            <div
              data-main-loader-progress
              style={{ transform: `scaleX(${Math.max(loadingPercent / 100, 0.02)})` }}
            />
          </div>
        </div>
      </div>

      {/* LEFT COLUMN */}
      <div
        data-el="left"
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          minWidth: 0,
          padding: "18px 0",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "4px 0",
          }}
        >
          <Link to="/" className="brand-link">
            Hafiz Yoosuf
          </Link>
        </div>

        <div
          style={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: "24px",
            maxWidth: "720px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <span
              style={{
                fontFamily: "'Geist Mono', ui-monospace, monospace",
                fontWeight: 500,
                fontSize: "14px",
                lineHeight: "100%",
                letterSpacing: "0.08em",
                color: "#8a8a8a",
              }}
            >
              ABOUT
            </span>
            <span
              style={{
                fontFamily: "'Geist', sans-serif",
                fontWeight: 600,
                fontSize: "16px",
                lineHeight: "145%",
                color: "#e5e5e5",
                textWrap: "pretty",
              }}
            >
              I&apos;m a UI/UX designer and motion artist who studies engineering, so I design things that look good, are easy to use, and actually get built. I&apos;m into psychology too, because why not? Aren&apos;t humans the most interesting creatures on this planet? I work mostly in{" "}
              <a
                href="https://www.figma.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#ffffff",
                  textDecoration: "underline",
                  textDecorationColor: "var(--accent)",
                  textDecorationThickness: "1px",
                  textUnderlineOffset: "3px",
                  cursor: "pointer",
                  transition: "color 180ms ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#ffffff")}
              >
                Figma
                <svg
                  width="8"
                  height="8"
                  viewBox="0 0 8 8"
                  fill="none"
                  style={{ verticalAlign: "super", marginLeft: "2px" }}
                >
                  <path d="M1.2 6.8L6.8 1.2M6.8 1.2H2.6M6.8 1.2V5.4" stroke="#f34951" strokeWidth="1.1" />
                </svg>
              </a>{" "}
              and{" "}
              <a
                href="https://www.adobe.com/products/aftereffects.html"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#ffffff",
                  textDecoration: "underline",
                  textDecorationColor: "var(--accent)",
                  textDecorationThickness: "1px",
                  textUnderlineOffset: "3px",
                  cursor: "pointer",
                  transition: "color 180ms ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#ffffff")}
              >
                After Effects
                <svg
                  width="8"
                  height="8"
                  viewBox="0 0 8 8"
                  fill="none"
                  style={{ verticalAlign: "super", marginLeft: "2px" }}
                >
                  <path d="M1.2 6.8L6.8 1.2M6.8 1.2H2.6M6.8 1.2V5.4" stroke="#f34951" strokeWidth="1.1" />
                </svg>
              </a>
              , make AMVs on the side, and I&apos;m building{" "}
              <a
                href={PHII_PROJECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#ffffff",
                  textDecoration: "underline",
                  textDecorationColor: "var(--accent)",
                  textDecorationThickness: "1px",
                  textUnderlineOffset: "3px",
                  cursor: "pointer",
                  transition: "color 180ms ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#ffffff")}
              >
                Phii
                <svg
                  width="8"
                  height="8"
                  viewBox="0 0 8 8"
                  fill="none"
                  style={{ verticalAlign: "super", marginLeft: "2px" }}
                >
                  <path d="M1.2 6.8L6.8 1.2M6.8 1.2H2.6M6.8 1.2V5.4" stroke="#f34951" strokeWidth="1.1" />
                </svg>
              </a>
              , it is a non-competitive community for creatives but more on that later. Most of my ideas show up mid-walk, so if you wanna have a walk or a talk,{" "}
              <a
                href="mailto:hafizyoosuf710@gmail.com"
                style={{
                  color: "#ffffff",
                  textDecoration: "underline",
                  textDecorationColor: "var(--accent)",
                  textDecorationThickness: "1px",
                  textUnderlineOffset: "3px",
                  cursor: "pointer",
                  transition: "color 180ms ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#ffffff")}
              >
                get in touch
                <svg
                  width="8"
                  height="8"
                  viewBox="0 0 8 8"
                  fill="none"
                  style={{ verticalAlign: "super", marginLeft: "2px" }}
                >
                  <path d="M1.2 6.8L6.8 1.2M6.8 1.2H2.6M6.8 1.2V5.4" stroke="#f34951" strokeWidth="1.1" />
                </svg>
              </a>
              .
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <span
              style={{
                fontFamily: "'Geist Mono', ui-monospace, monospace",
                fontWeight: 500,
                fontSize: "14px",
                lineHeight: "100%",
                letterSpacing: "0.08em",
                color: "#8a8a8a",
              }}
            >
              LINKS
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px", alignItems: "flex-start" }}>
              <div ref={socialsWrapRef} style={{ position: "relative", display: "flex", alignItems: "center" }}>
                <button
                  type="button"
                  className={`nav-btn ${socialsOpen ? "is-active" : ""}`}
                  onClick={() => setSocialsOpen((v) => !v)}
                >
                  SOCIALS
                </button>
                <div
                  data-socials-popup
                  className={socialsOpen ? "is-open" : ""}
                  ref={socialsRef}
                >
                  <a
                    href="https://instagram.com/z4rchx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-item"
                  >
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontWeight: 500, fontSize: "11px", letterSpacing: "0.08em", color: "#71717a", width: "82px" }}>
                      INSTAGRAM
                    </span>
                    <span className="social-handle" style={{ fontFamily: "'Geist', sans-serif", fontWeight: 600, fontSize: "14px", color: "#ffffff", transition: "color 180ms ease" }}>
                      z4rchx
                    </span>
                  </a>
                  <a
                    href="https://x.com/z4f3x"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-item"
                  >
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontWeight: 500, fontSize: "11px", letterSpacing: "0.08em", color: "#71717a", width: "82px" }}>
                      X
                    </span>
                    <span className="social-handle" style={{ fontFamily: "'Geist', sans-serif", fontWeight: 600, fontSize: "14px", color: "#ffffff", transition: "color 180ms ease" }}>
                      z4f3x
                    </span>
                  </a>
                  <a
                    href="https://www.youtube.com/@zafkiel3429"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-item"
                  >
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontWeight: 500, fontSize: "11px", letterSpacing: "0.08em", color: "#71717a", width: "82px" }}>
                      YOUTUBE
                    </span>
                    <span className="social-handle" style={{ fontFamily: "'Geist', sans-serif", fontWeight: 600, fontSize: "14px", color: "#ffffff", transition: "color 180ms ease" }}>
                      @zafkiel3429
                    </span>
                  </a>
                  <div className="social-item">
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontWeight: 500, fontSize: "11px", letterSpacing: "0.08em", color: "#71717a", width: "82px" }}>
                      DISCORD
                    </span>
                    <span className="social-handle" style={{ fontFamily: "'Geist', sans-serif", fontWeight: 600, fontSize: "14px", color: "#ffffff" }}>
                      z4k1el
                    </span>
                  </div>
                  <a
                    href="https://wa.me/918592882354"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-item"
                  >
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontWeight: 500, fontSize: "11px", letterSpacing: "0.08em", color: "#71717a", width: "82px" }}>
                      WHATSAPP
                    </span>
                    <span className="social-handle" style={{ fontFamily: "'Geist', sans-serif", fontWeight: 600, fontSize: "14px", color: "#ffffff", transition: "color 180ms ease" }}>
                      +91 8592882354
                    </span>
                  </a>
                  <a
                    href="mailto:hafizyoosuf710@gmail.com"
                    className="social-item"
                  >
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontWeight: 500, fontSize: "11px", letterSpacing: "0.08em", color: "#71717a", width: "82px" }}>
                      MAIL
                    </span>
                    <span className="social-handle" style={{ fontFamily: "'Geist', sans-serif", fontWeight: 600, fontSize: "14px", color: "#ffffff", transition: "color 180ms ease" }}>
                      hafizyoosuf710
                    </span>
                  </a>
                </div>
              </div>

              <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                <button
                  type="button"
                  className={`nav-btn ${blogOpen ? "is-active" : ""}`}
                  onClick={() => setBlogOpen((v) => !v)}
                >
                  BLOG
                </button>
                <span
                  ref={blogNoteRef}
                  style={{
                    position: "absolute",
                    left: "calc(100% + 14px)",
                    opacity: blogOpen ? 1 : 0,
                    visibility: blogOpen ? "visible" : "hidden",
                    transition: "opacity 180ms ease, visibility 180ms ease",
                    fontFamily: "'Geist Mono', ui-monospace, monospace",
                    fontWeight: 500,
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    color: "var(--accent)",
                    whiteSpace: "nowrap",
                  }}
                >
                  COMING SOON
                </span>
              </div>

              <a
                href={RESUME_DRIVE_URL && RESUME_DRIVE_URL.trim() !== "" ? RESUME_DRIVE_URL : "/Hafiz_Yoosuf_Resume.pdf"}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-btn"
              >
                RESUME
              </a>
              <Link to="/guestbook" className="nav-btn">
                GUESTBOOK
              </Link>
              <Link to="/wordle" className="nav-btn">
                WORDLE
              </Link>
            </div>
          </div>
        </div>

        <div
          data-el="stack-tags"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            padding: "4px 0",
          }}
        >
          <span
            style={{
              fontFamily: "'Geist Mono', ui-monospace, monospace",
              fontWeight: 500,
              fontSize: "14px",
              lineHeight: "100%",
              letterSpacing: "0.08em",
              color: "#8a8a8a",
            }}
          >
            STACK
          </span>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px 16px",
              maxWidth: "460px",
            }}
          >
            {README_TAGS.map((tag) => (
              <span
                key={tag.label}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontFamily: "'Geist Mono', ui-monospace, monospace",
                  fontSize: "12px",
                  lineHeight: "1.2",
                  letterSpacing: "0.02em",
                  color: "#e2e8ff",
                  whiteSpace: "nowrap",
                }}
              >
                <StackIcon label={tag.label} color={tag.color} />
                {tag.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* PROJECTS DRIFTING PANEL */}
      <div
        data-el="projects"
        ref={panelRef}
        style={{
          position: "relative",
          width: hasInitialRebuildFinished ? "486px" : "784px",
          maxWidth: hasInitialRebuildFinished ? "48vw" : "70vw",
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          transition: "width 900ms cubic-bezier(0.16,1,0.3,1), max-width 900ms cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <div
          data-el="proj-inner"
          ref={containerRef}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          onMouseMove={handleMove}
          onClick={goToProjects}
          role="link"
          aria-label="View all projects"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          style={{
            position: "relative",
            width: "100%",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            cursor: "pointer",
          }}
        >
          {/* ROW 0 */}
          <div
            data-row="0"
            style={{
              position: "relative",
              flex: "none",
              overflow: "hidden",
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "flex-start",
            }}
          >
            <div
              data-strip="0"
              style={{
                display: "flex",
                flexDirection: "row",
                gap: "10px",
                alignItems: "stretch",
                flexShrink: 0,
                willChange: "transform",
              }}
            >
              <HomeMediaCard
                isVideo
                src="/assets/projects/motion/StockBud.webm"
                onLoadedMetadata={handleVideoMetadata}
              />
              <HomeMediaCard
                src="/assets/projects/ui/Noveo.webp"
                alt="Noveo interface project preview"
              />
              <HomeMediaCard
                isVideo
                extra
                src="/assets/projects/motion/Infinity.webm"
                onLoadedMetadata={handleVideoMetadata}
              />
              <HomeMediaCard
                extra
                src="/assets/projects/ui/Vire.webp"
                alt="Vire interface project preview"
              />
            </div>
          </div>

          {/* ROW 1 */}
          <div
            data-row="1"
            style={{
              position: "relative",
              flex: "none",
              overflow: "hidden",
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "flex-start",
            }}
          >
            <div
              data-strip="1"
              style={{
                display: "flex",
                flexDirection: "row",
                gap: "10px",
                alignItems: "stretch",
                flexShrink: 0,
                willChange: "transform",
              }}
            >
              <HomeMediaCard
                isVideo
                src="/assets/projects/motion/T2Chat.webm"
                onLoadedMetadata={handleVideoMetadata}
              />
              <HomeMediaCard
                src="/assets/projects/ui/asmitha.webp"
                alt="Asmitha interface project preview"
              />
              <HomeMediaCard
                isVideo
                extra
                src="/assets/projects/motion/Vireclub.webm"
                onLoadedMetadata={handleVideoMetadata}
              />
              <HomeMediaCard
                extra
                src="/assets/projects/ui/nxhuman.webp"
                alt="NxHuman interface project preview"
              />
            </div>
          </div>

          {/* ROW 2 */}
          <div
            data-row="2"
            style={{
              position: "relative",
              flex: "none",
              overflow: "hidden",
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "flex-start",
            }}
          >
            <div
              data-strip="2"
              style={{
                display: "flex",
                flexDirection: "row",
                gap: "10px",
                alignItems: "stretch",
                flexShrink: 0,
                willChange: "transform",
              }}
            >
              <HomeMediaCard
                isVideo
                src="/assets/projects/motion/Extraordinary.webm"
                onLoadedMetadata={handleVideoMetadata}
              />
              <HomeMediaCard
                src="/assets/projects/ui/nxhuman.webp"
                alt="NxHuman interface project preview"
              />
            </div>
          </div>

          {/* ROW 3 */}
          <div
            data-row="3"
            style={{
              position: "relative",
              flex: "none",
              overflow: "hidden",
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "flex-start",
            }}
          >
            <div
              data-strip="3"
              style={{
                display: "flex",
                flexDirection: "row",
                gap: "10px",
                alignItems: "stretch",
                flexShrink: 0,
                willChange: "transform",
              }}
            >
              <HomeMediaCard
                isVideo
                src="/assets/projects/motion/Muster AI.webm"
                onLoadedMetadata={handleVideoMetadata}
              />
              <HomeMediaCard
                src="/assets/projects/ui/Vire.webp"
                alt="Vire interface project preview"
              />
            </div>
          </div>
        </div>
      </div>

      {/* CURSOR TOOLTIP */}
      <div
        data-tooltip
        ref={tooltipRef}
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          opacity: 0,
          pointerEvents: "none",
          zIndex: 50,
          transition: "opacity 150ms ease",
          background: "#ffffff",
          color: "#000000",
          fontFamily: "'Geist Mono', ui-monospace, monospace",
          fontWeight: 600,
          fontSize: "12px",
          lineHeight: "100%",
          letterSpacing: "0.08em",
          padding: "8px 14px",
          borderRadius: "999px",
          whiteSpace: "nowrap",
          boxShadow: "0 6px 20px rgba(0,0,0,0.6)",
          border: "1px solid rgba(243, 73, 81, 0.4)",
        }}
      >
        CLICK TO VIEW ALL PROJECTS
      </div>

      {/* SWARM REBUILD MULTIPLAYER LOADER */}
      {swarmActive && (
        <SwarmRebuildLoader
          targetSelector='[data-el="page"]'
          onReady={() => setIsLoaded(true)}
          onComplete={handleSwarmComplete}
        />
      )}
    </div>
  );
}
