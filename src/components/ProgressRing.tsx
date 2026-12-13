"use client";

import { useId, type ReactNode } from "react";

export interface ProgressRingProps {
  /** 0–100 */
  value: number;
  /** Accessible name, e.g. "Weekly progress". */
  label: string;
  /** Internal SVG size in viewBox units — the ring scales with its container. */
  size?: number;
  stroke?: number;
  /** Solid colour; when omitted a lime gradient is used. */
  color?: string;
  className?: string;
  children?: ReactNode;
}

export default function ProgressRing({
  value,
  label,
  size = 120,
  stroke = 10,
  color,
  className = "",
  children,
}: ProgressRingProps) {
  const gradientId = useId();
  const clamped = Math.min(100, Math.max(0, value));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clamped / 100);

  return (
    <div
      className={`relative aspect-square ${className}`}
      role="img"
      aria-label={`${label}: ${clamped}%`}
    >
      <svg viewBox={`0 0 ${size} ${size}`} className="h-full w-full -rotate-90" aria-hidden="true">
        {!color && (
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E8FF8A" />
              <stop offset="100%" stopColor="#A6D80F" />
            </linearGradient>
          </defs>
        )}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-white/[0.07]"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color ?? `url(#${gradientId})`}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
      </svg>
      {children && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          {children}
        </div>
      )}
    </div>
  );
}
