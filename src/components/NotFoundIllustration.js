"use client";

import { motion, useReducedMotion } from "motion/react";

// A confused resume holding a magnifying glass. Pure inline SVG so there are
// no image assets to host; it gently floats and looks around.
export default function NotFoundIllustration({ className = "" }) {
  const reduce = useReducedMotion();

  const float = reduce
    ? {}
    : {
        animate: { y: [0, -12, 0] },
        transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
      };

  const look = reduce
    ? {}
    : {
        animate: { x: [-2.5, 2.5, -2.5] },
        transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
      };

  const glass = reduce
    ? {}
    : {
        animate: { rotate: [-6, 6, -6] },
        transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
        style: { originX: "255px", originY: "205px" },
      };

  return (
    <svg
      viewBox="0 0 400 360"
      className={className}
      role="img"
      aria-label="A confused resume holding a magnifying glass, searching for a missing page"
    >
      {/* Ground shadow */}
      <ellipse
        cx="200"
        cy="330"
        rx="105"
        ry="14"
        fill="#141a44"
        opacity="0.28"
      />

      {/* Floating question marks */}
      <g
        fontFamily="var(--font-space-grotesk), sans-serif"
        fontWeight="700"
        fill="#ffffff"
      >
        <text x="70" y="90" fontSize="34" opacity="0.55">
          ?
        </text>
        <text x="330" y="70" fontSize="26" opacity="0.4">
          ?
        </text>
        <text x="310" y="170" fontSize="40" opacity="0.65">
          ?
        </text>
      </g>

      <motion.g {...float}>
        {/* Legs */}
        <rect x="155" y="278" width="14" height="40" rx="7" fill="#ffffff" />
        <rect x="231" y="278" width="14" height="40" rx="7" fill="#ffffff" />
        <ellipse cx="160" cy="320" rx="16" ry="8" fill="#e8b923" />
        <ellipse cx="236" cy="320" rx="16" ry="8" fill="#e8b923" />

        {/* Paper body with folded corner */}
        <path
          d="M110 60 H250 L290 100 V282 Q290 292 280 292 H120 Q110 292 110 282 Z"
          fill="#ffffff"
        />
        <path d="M250 60 L290 100 H260 Q250 100 250 90 Z" fill="#e8b923" />

        {/* Header block + text lines */}
        <rect x="132" y="82" width="70" height="10" rx="5" fill="#5b54f0" />
        <rect x="132" y="102" width="46" height="6" rx="3" fill="#c9cde0" />
        <rect x="132" y="208" width="130" height="7" rx="3.5" fill="#dfe2ef" />
        <rect x="132" y="224" width="108" height="7" rx="3.5" fill="#dfe2ef" />
        <rect x="132" y="240" width="120" height="7" rx="3.5" fill="#dfe2ef" />
        <rect x="132" y="256" width="72" height="7" rx="3.5" fill="#dfe2ef" />

        {/* Face */}
        <g>
          <ellipse
            cx="170"
            cy="150"
            rx="19"
            ry="22"
            fill="#f4f5fb"
            stroke="#c9cde0"
            strokeWidth="2"
          />
          <ellipse
            cx="232"
            cy="150"
            rx="19"
            ry="22"
            fill="#f4f5fb"
            stroke="#c9cde0"
            strokeWidth="2"
          />
          <motion.g {...look}>
            <circle cx="170" cy="152" r="8" fill="#141a44" />
            <circle cx="232" cy="152" r="8" fill="#141a44" />
            <circle cx="173" cy="148" r="2.6" fill="#ffffff" />
            <circle cx="235" cy="148" r="2.6" fill="#ffffff" />
          </motion.g>
          {/* Worried brows */}
          <path
            d="M152 124 Q170 114 186 122"
            stroke="#141a44"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M216 122 Q232 114 250 124"
            stroke="#141a44"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          {/* Mouth: small "o" */}
          <ellipse cx="201" cy="188" rx="8" ry="10" fill="#141a44" />
          <ellipse cx="201" cy="192" rx="4" ry="4.5" fill="#e0564c" />
        </g>

        {/* Left arm */}
        <path
          d="M110 190 Q84 205 90 232"
          stroke="#ffffff"
          strokeWidth="13"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="90" cy="236" r="9" fill="#ffffff" />

        {/* Right arm + magnifying glass */}
        <path
          d="M290 190 Q318 190 306 160"
          stroke="#ffffff"
          strokeWidth="13"
          strokeLinecap="round"
          fill="none"
        />
        <motion.g {...glass}>
          <line
            x1="306"
            y1="160"
            x2="326"
            y2="120"
            stroke="#e8b923"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <circle
            cx="338"
            cy="92"
            r="30"
            fill="#ffffff"
            fillOpacity="0.22"
            stroke="#e8b923"
            strokeWidth="8"
          />
          <path
            d="M322 82 Q328 70 342 68"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
          />
        </motion.g>
      </motion.g>
    </svg>
  );
}
