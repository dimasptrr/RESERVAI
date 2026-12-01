import React from "react";

export default function ReservaiLogo({
  size = 40,
  showTagline = true,
  variant = "light",
  className = "",
}) {
  const textColor = variant === "dark" ? "#142B45" : "#FFFFFF";
  const taglineColor = variant === "dark" ? "#64748B" : "#94A3B8";

  return (
    <div
      className={`inline-flex items-center gap-2.5 ${className}`}
      style={{ color: textColor }}
    >
      {/* RESERVAI Icon */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="RESERVAI logo icon"
        className="shrink-0 drop-shadow-sm"
      >
        {/* Outer geological hexagon */}
        <path
          d="M32 3.5L56.5 17.5V46.5L32 60.5L7.5 46.5V17.5L32 3.5Z"
          stroke="#2477B8"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />

        {/* AI network */}
        <path
          d="M20 18L32 25L44 18M32 25V34"
          stroke="#2477B8"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="20" cy="18" r="3.5" fill="#2477B8" />
        <circle cx="32" cy="25" r="3.5" fill="#2477B8" />
        <circle cx="44" cy="18" r="3.5" fill="#2477B8" />

        {/* Geological layers */}
        <path
          d="M10 35C18 30 25 32 32 35C40 38 47 37 54 32V42C46 47 39 47 32 44C24 41 17 41 10 46V35Z"
          fill="#2A9D8F"
        />
        <path
          d="M10 46C18 41 25 42 32 45C40 48 47 47 54 43V49L32 57L10 49V46Z"
          fill="#E9A23B"
        />

        {/* Well bore and target */}
        <path
          d="M32 29V48"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle
          cx="32"
          cy="48"
          r="4"
          fill="#FFFFFF"
          stroke="#2477B8"
          strokeWidth="2"
        />
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-none min-w-0">
        <div
          style={{
            fontSize: size * 0.48,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            whiteSpace: "nowrap",
          }}
        >
          RESERV
          <span style={{ color: "#3B82F6" }}>AI</span>
        </div>

        {showTagline && (
          <span
            style={{
              marginTop: 4,
              fontSize: Math.max(8, size * 0.16),
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: taglineColor,
              whiteSpace: "nowrap",
            }}
          >
            RESERVOIR INTELLIGENCE
          </span>
        )}
      </div>
    </div>
  );
}
