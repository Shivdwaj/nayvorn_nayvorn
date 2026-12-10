import React from "react";

interface NayvornLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function NayvornLogo({
  className = "",
  size = "md",
}: NayvornLogoProps) {
  const dimensions =
    size === "lg"
      ? "h-12 w-auto"
      : size === "sm"
        ? "h-8 w-auto"
        : "h-10 w-auto";

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <svg
        viewBox="0 0 128 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`${dimensions} shrink-0`}
      >
        <defs>
          {/* Smooth transition from Cream (#fff5e1) terminals into Deep Crimson (#8b0d1a) ribbons */}
          <linearGradient
            id="nv-ribbon-grad"
            x1="14"
            y1="62"
            x2="86"
            y2="14"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#fff5e1" />
            <stop offset="32%" stopColor="#fff5e1" />
            <stop offset="56%" stopColor="#a31120" />
            <stop offset="100%" stopColor="#8b0d1a" />
          </linearGradient>

          <g id="nv-half-mark">
            {/* Upper-left outer crimson strand + terminal */}
            <path
              d="M 35 28 C 51 15, 72 8, 84 14 C 91 18, 90 27, 81 33"
              stroke="#a31120"
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <circle
              cx="31"
              cy="31"
              r="5.2"
              fill="#000000"
              stroke="#a31120"
              strokeWidth="3.8"
            />

            {/* Middle diagonal strand + outer-left terminal */}
            <path
              d="M 21 52 L 54 27 C 66 18, 79 16, 84 22 C 87 26, 82 32, 74 37"
              stroke="url(#nv-ribbon-grad)"
              strokeWidth="4.6"
              strokeLinecap="round"
            />
            <circle
              cx="16"
              cy="55"
              r="5.2"
              fill="#000000"
              stroke="#fff5e1"
              strokeWidth="3.8"
            />

            {/* Inner diagonal strand + inner-left terminal */}
            <path
              d="M 33 56 L 59 36 C 68 29, 77 27, 78 31 C 79 34, 74 38, 67 41"
              stroke="url(#nv-ribbon-grad)"
              strokeWidth="4.4"
              strokeLinecap="round"
            />
            <circle
              cx="28"
              cy="59"
              r="5.2"
              fill="#000000"
              stroke="#fff5e1"
              strokeWidth="3.8"
            />
          </g>
        </defs>

        {/* Top half */}
        <use href="#nv-half-mark" />
        {/* Exact 180-degree rotated bottom half */}
        <use href="#nv-half-mark" transform="rotate(180 64 44)" />
      </svg>
    </span>
  );
}
