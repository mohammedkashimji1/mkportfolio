import React from "react";

interface MonogramProps {
  className?: string;
  size?: number;
}

export const Monogram: React.FC<MonogramProps> = ({ className = "w-6 h-6", size = 24 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 19.5V4.5L12 12.5L20 4.5V19.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12.5" r="1.2" fill="currentColor" />
    </svg>
  );
};