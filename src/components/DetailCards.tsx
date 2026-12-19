"use client";

import { Droplet, Sun, Sunrise, Wind } from "lucide-react";
import { getHumidityLabel, getUvAdvice, getWindDirectionInfo } from "@/lib/weather";
import { CurrentWeather, DailyItem } from "@/lib/types";
import {
  HumidityBlueBirds,
  SunsetWhiteBird,
  UvSunglassesBird,
  WindBlackBird,
} from "@/components/BirdMascots";

interface DetailCardsProps {
  current: CurrentWeather;
  today: DailyItem;
}

// การ์ดสรุป 4 ใบด้านล่าง: ดัชนี UV, ลม, ความชื้น, พระอาทิตย์ขึ้น/ตก
export function DetailCards({ current, today }: DetailCardsProps) {
  const uv = getUvAdvice(current.uvIndex);
  const windDir = getWindDirectionInfo(current.windDirection);
  const humidityLabel = getHumidityLabel(current.humidity);

  // คำนวณมุมเข็มเกจ UV (0 ถึง 11+)
  const uvRatio = Math.min(1, Math.max(0, current.uvIndex / 11));
  const uvAngle = Math.PI - uvRatio * Math.PI; // ซ้าย (PI) -> ขวา (0)
  const uvDotX = 64 + 46 * Math.cos(uvAngle);
  const uvDotY = 66 - 46 * Math.sin(uvAngle);

  // คำนวณตำแหน่งดวงอาทิตย์บนเส้นโค้งระหว่างพระอาทิตย์ขึ้น-ตก
  const toMinutes = (hhmm: string) => {
    const [h, m] = hhmm.split(":").map(Number);
    return (h || 0) * 60 + (m || 0);
  };
  const nowDate = new Date(current.time);
  const nowMins = nowDate.getHours() * 60 + nowDate.getMinutes();
  const riseMins = toMinutes(today.sunrise);
  const setMins = toMinutes(today.sunset);
  const sunProgress = Math.min(1, Math.max(0, (nowMins - riseMins) / Math.max(1, setMins - riseMins)));

  // จุดบน quadratic bezier: M 14 58 Q 90 4 166 58
  const t = sunProgress;
  const sunX = (1 - t) * (1 - t) * 14 + 2 * (1 - t) * t * 90 + t * t * 166;
  const sunY = (1 - t) * (1 - t) * 58 + 2 * (1 - t) * t * 4 + t * t * 58;

  // คำนวณระดับคลื่นความชื้น
  const waveY = 70 - (current.humidity / 100) * 44;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {/* 1. ดัชนี UV */}
      <div className="comic-card rounded-[24px] bg-white p-5 transition hover:-translate-y-0.5 dark:bg-slate-900/95">
        <div className="mb-2 flex items-center justify-between text-sm font-bold text-slate-900 dark:text-slate-100">
          <div className="flex items-center gap-2">
            <Sun className="h-4 w-4 text-amber-500" />
            <span>ดัชนี UV</span>
          </div>
          <UvSunglassesBird />
        </div>
        <div className="flex items-center gap-3">
          <div className="relative flex w-32 shrink-0 flex-col items-center">
            <svg viewBox="0 0 128 76" className="h-[74px] w-full">
              <defs>
                <linearGradient id="uvArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22C55E" />
                  <stop offset="40%" stopColor="#FACC15" />
                  <stop offset="70%" stopColor="#F97316" />
                  <stop offset="100%" stopColor="#EF4444" />
                </linearGradient>
              </defs>
              <path
                d="M 18 66 A 46 46 0 0 1 110 66"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="10"
                strokeLinecap="round"
                className="dark:stroke-slate-700"
              />
              <path
                d="M 18 66 A 46 46 0 0 1 110 66"
                fill="none"
                stroke="url(#uvArcGrad)"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <circle cx={uvDotX} cy={uvDotY} r="7" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="3" />
            </svg>
            <div className="-mt-9 text-center">
              <div className="text-2xl font-bold leading-none text-slate-900 dark:text-white">
                {Math.round(current.uvIndex)}
              </div>
              <span className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${uv.badgeClass}`}>
                {uv.level}
              </span>
            </div>
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">{uv.title}</div>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{uv.desc}</p>
          </div>
        </div>
      </div>

      {/* 2. ลม */}
      <div className="comic-card rounded-[24px] bg-white p-5 transition hover:-translate-y-0.5 dark:bg-slate-900/95">
        <div className="mb-2 flex items-center justify-between text-sm font-bold text-slate-900 dark:text-slate-100">
          <div className="flex items-center gap-2">
            <Wind className="h-4 w-4 text-sky-500" />
            <span>ลม</span>
          </div>
          <WindBlackBird />
        </div>
        <div className="flex items-center gap-4">
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-sky-200 bg-sky-50/70 dark:border-slate-700 dark:bg-slate-800/70">
            <span className="absolute top-1 text-[10px] font-bold text-slate-500">N</span>
            <span className="absolute bottom-1 text-[10px] font-bold text-slate-500">S</span>
            <span className="absolute left-1.5 text-[10px] font-bold text-slate-500">W</span>
            <span className="absolute right-1.5 text-[10px] font-bold text-slate-500">E</span>
            {/* เข็มทิศหมุนตามทิศทางลมจริง */}
            <svg
              viewBox="0 0 40 40"
              className="h-10 w-10 transition-transform duration-700"
              style={{ transform: `rotate(${current.windDirection}deg)` }}
            >
              <polygon points="20,4 25,20 20,17 15,20" fill="#2563EB" />
              <polygon points="20,36 25,20 20,23 15,20" fill="#93C5FD" />
              <circle cx="20" cy="20" r="2.5" fill="#1E40AF" />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="text-2xl font-bold text-slate-900 dark:text-white">
              {current.windSpeed} <span className="text-sm font-medium text-slate-500">กม./ชม.</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {windDir.thai} ({windDir.abbr})
            </p>
          </div>
        </div>
      </div>

      {/* 3. ความชื้น */}
      <div className="comic-card rounded-[24px] bg-white p-5 transition hover:-translate-y-0.5 dark:bg-slate-900/95">
        <div className="mb-2 flex items-center justify-between text-sm font-bold text-slate-900 dark:text-slate-100">
          <div className="flex items-center gap-2">
            <Droplet className="h-4 w-4 text-blue-500" />
            <span>ความชื้น</span>
          </div>
          <HumidityBlueBirds />
        </div>
        <div className="flex items-center gap-4">
          <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-sky-100 bg-sky-50/70 dark:border-slate-700 dark:bg-slate-800">
            <svg viewBox="0 0 120 80" className="h-full w-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="humidGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.35" />
                </linearGradient>
              </defs>
              <path
                d={`M0 ${waveY} Q 30 ${waveY - 8}, 60 ${waveY} T 120 ${waveY} L 120 80 L 0 80 Z`}
                fill="url(#humidGrad)"
                className="transition-all duration-700"
              />
              <path
                d={`M0 ${waveY} Q 30 ${waveY - 8}, 60 ${waveY} T 120 ${waveY}`}
                fill="none"
                stroke="#2563EB"
                strokeWidth="2.5"
              />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="text-3xl font-bold text-slate-900 dark:text-white">{current.humidity}%</div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{humidityLabel}</p>
          </div>
        </div>
      </div>

      {/* 4. พระอาทิตย์ขึ้น / ตก */}
      <div className="comic-card rounded-[24px] bg-white p-5 transition hover:-translate-y-0.5 dark:bg-slate-900/95">
        <div className="mb-2 flex items-center justify-between text-sm font-bold text-slate-900 dark:text-slate-100">
          <div className="flex items-center gap-2">
            <Sunrise className="h-4 w-4 text-amber-500" />
            <span>พระอาทิตย์ขึ้น / ตก</span>
          </div>
          <SunsetWhiteBird />
        </div>
        <div className="flex flex-col justify-between">
          <svg viewBox="0 0 180 68" className="h-16 w-full">
            <path
              d="M 14 58 Q 90 4 166 58"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="2.5"
              strokeDasharray="4 4"
              className="dark:stroke-slate-700"
            />
            <path
              d="M 14 58 Q 90 4 166 58"
              fill="none"
              stroke="#FBBF24"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* เงาภูเขาเบา ๆ ด้านล่างให้เหมือนภาพตัวอย่าง */}
            <path
              d="M 28 60 L 66 44 L 92 52 L 122 40 L 154 60 Z"
              fill="#DBEAFE"
              opacity="0.7"
              className="dark:fill-slate-800"
            />
            <circle cx={sunX} cy={sunY} r="7" fill="#FACC15" stroke="#FEF08A" strokeWidth="3" />
          </svg>
          <div className="mt-1 flex items-center justify-between text-xs">
            <div>
              <div className="font-bold text-slate-900 dark:text-white">{today.sunrise}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">พระอาทิตย์ขึ้น</div>
            </div>
            <div className="text-right">
              <div className="font-bold text-slate-900 dark:text-white">{today.sunset}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">พระอาทิตย์ตก</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
