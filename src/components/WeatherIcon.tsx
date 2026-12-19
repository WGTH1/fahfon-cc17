"use client";

import { describeWeatherCode } from "@/lib/weather";

interface WeatherIconProps {
  code: number;
  isDay?: boolean;
  size?: number;
  className?: string;
}

// ไอคอนสภาพอากาศแบบ SVG สไตล์โมเดิร์นคลีน ใกล้เคียงภาพตัวอย่าง
export function WeatherIcon({ code, isDay = true, size = 48, className = "" }: WeatherIconProps) {
  const { kind } = describeWeatherCode(code);

  // เมฆพื้นฐานที่ใช้ซ้ำ
  const CloudShape = ({ dark = false }: { dark?: boolean }) => (
    <g>
      <path
        d="M16 42h30a10 10 0 0 0 1.4-19.9A13.5 13.5 0 0 0 21.6 18 11 11 0 0 0 16 42z"
        fill={dark ? "url(#cloudDarkGrad)" : "url(#cloudGrad)"}
      />
    </g>
  );

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-label={describeWeatherCode(code).label}
    >
      <defs>
        <linearGradient id="sunGrad" x1="16" y1="12" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE169" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="moonGrad" x1="20" y1="12" x2="46" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="cloudGrad" x1="14" y1="14" x2="48" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#CFE4FA" />
        </linearGradient>
        <linearGradient id="cloudDarkGrad" x1="14" y1="14" x2="48" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E2ECF7" />
          <stop offset="100%" stopColor="#9DB8D6" />
        </linearGradient>
      </defs>

      {kind === "sun" && isDay && (
        <g>
          <circle cx="32" cy="32" r="12" fill="url(#sunGrad)" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <line
              key={angle}
              x1="32"
              y1="9"
              x2="32"
              y2="14"
              stroke="#FBBF24"
              strokeWidth="3.5"
              strokeLinecap="round"
              transform={`rotate(${angle} 32 32)`}
            />
          ))}
        </g>
      )}

      {kind === "sun" && !isDay && (
        <path
          d="M42 36a14 14 0 0 1-16-18 14 14 0 1 0 16 18z"
          fill="url(#moonGrad)"
        />
      )}

      {kind === "partly" && (
        <g>
          {isDay ? (
            <g transform="translate(10,-4)">
              <circle cx="32" cy="24" r="9" fill="url(#sunGrad)" />
              {[0, 60, 120, 180, 240, 300].map((angle) => (
                <line
                  key={angle}
                  x1="32"
                  y1="10"
                  x2="32"
                  y2="13"
                  stroke="#FBBF24"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  transform={`rotate(${angle} 32 24)`}
                />
              ))}
            </g>
          ) : (
            <path
              d="M48 27a10 10 0 0 1-11.5-12.5A10 10 0 1 0 48 27z"
              fill="url(#moonGrad)"
            />
          )}
          <g transform="translate(0,4)">
            <CloudShape />
          </g>
        </g>
      )}

      {(kind === "cloud" || kind === "fog") && (
        <g transform="translate(0,4)">
          <CloudShape dark={kind === "fog"} />
          {kind === "fog" && (
            <>
              <line x1="16" y1="50" x2="46" y2="50" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
              <line x1="20" y1="56" x2="42" y2="56" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
            </>
          )}
        </g>
      )}

      {(kind === "drizzle" || kind === "rain" || kind === "heavy-rain") && (
        <g>
          <g transform="translate(0,-2)">
            <CloudShape dark={kind === "heavy-rain"} />
          </g>
          {/* หยดฝน */}
          <line x1="22" y1="45" x2="19" y2="53" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
          <line x1="32" y1="45" x2="29" y2="53" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
          <line x1="42" y1="45" x2="39" y2="53" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
          {kind === "heavy-rain" && (
            <>
              <line x1="27" y1="52" x2="25" y2="58" stroke="#1D4ED8" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="37" y1="52" x2="35" y2="58" stroke="#1D4ED8" strokeWidth="2.8" strokeLinecap="round" />
            </>
          )}
        </g>
      )}

      {kind === "thunder" && (
        <g>
          <g transform="translate(0,-2)">
            <CloudShape dark />
          </g>
          <path d="M33 40l-7 11h6l-2 9 9-12h-6l3-8z" fill="#FBBF24" stroke="#F59E0B" strokeWidth="1" />
          <line x1="20" y1="46" x2="17" y2="54" stroke="#3B82F6" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="45" y1="46" x2="42" y2="54" stroke="#3B82F6" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
