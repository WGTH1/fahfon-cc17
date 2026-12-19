"use client";

import { useState } from "react";

// ตัวละครการ์ตูนนกสไตล์ Angry Birds + กดแล้วปล่อยพลังพิเศษตามความสามารถแต่ละตัว!
function InteractiveBird({
  children,
  powerClass,
  powerLabel,
}: {
  children: React.ReactNode;
  powerClass: string;
  powerLabel: string;
}) {
  const [active, setActive] = useState(false);

  const trigger = () => {
    setActive(false);
    requestAnimationFrame(() => {
      setActive(true);
      setTimeout(() => setActive(false), 600);
    });
  };

  return (
    <button
      type="button"
      onClick={trigger}
      title={`คลิกเพื่อใช้พลัง: ${powerLabel}`}
      className={`relative cursor-pointer select-none transition hover:scale-110 ${active ? powerClass : ""}`}
    >
      {children}
      {active && (
        <span className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#ffd76a] px-2 py-0.5 text-[10px] font-black text-[#2a0f63] shadow">
          {powerLabel}
        </span>
      )}
    </button>
  );
}

export function SlingshotLogoIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" className="shrink-0">
      <path d="M12 10 L20 26 L20 42 L28 42 L28 26 L36 10 L29 10 L24 22 L19 10 Z" fill="#A16227" stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
      <path d="M14 14 Q24 18 34 14" stroke="#7F1D1D" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="15" cy="12" r="2.2" fill="#EF4444" stroke="#0F172A" strokeWidth="1.5" />
      <circle cx="33" cy="12" r="2.2" fill="#EF4444" stroke="#0F172A" strokeWidth="1.5" />
    </svg>
  );
}

export function HeroRedBird() {
  return (
    <svg width="118" height="118" viewBox="0 0 120 120" fill="none" className="animate-float-slow drop-shadow-[0_6px_0_rgba(15,23,42,0.4)]">
      {/* หาง */}
      <path d="M22 72 L8 64 L12 76 L6 82 L24 80 Z" fill="#0F172A" />
      {/* ตัวนกแดง */}
      <circle cx="62" cy="72" r="36" fill="#DC2626" stroke="#0F172A" strokeWidth="4" />
      {/* ท้องขาว */}
      <ellipse cx="64" cy="96" rx="22" ry="11" fill="#FEF3C7" stroke="#0F172A" strokeWidth="3" />
      {/* จุดแก้ม */}
      <circle cx="42" cy="80" r="3" fill="#B91C1C" />
      <circle cx="48" cy="86" r="2" fill="#B91C1C" />
      {/* ตา */}
      <circle cx="52" cy="68" r="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
      <circle cx="72" cy="68" r="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
      <circle cx="55" cy="69" r="3" fill="#0F172A" />
      <circle cx="70" cy="69" r="3" fill="#0F172A" />
      {/* คิ้วเข้ม */}
      <path d="M36 58 L62 66 L88 58" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      {/* ปากเหลือง */}
      <path d="M54 78 L72 78 L63 92 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
      <path d="M56 78 L70 78 L63 72 Z" fill="#FDE047" stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
      {/* หมวกกันฝนสีเหลือง */}
      <path d="M24 50 Q62 20 100 50 Q62 56 24 50 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="4" strokeLinejoin="round" />
      <path d="M36 46 Q62 12 88 46 Z" fill="#FDE047" stroke="#0F172A" strokeWidth="4" strokeLinejoin="round" />
      <line x1="62" y1="22" x2="62" y2="44" stroke="#EAB308" strokeWidth="3" />
    </svg>
  );
}

export function PeekingYellowBird() {
  return (
    <InteractiveBird powerClass="bird-dash" powerLabel="⚡ พุ่งสปีด!">
      <img
        src="/birds/chuck.jpg"
        alt="Chuck นกเหลืองสายสปีด"
        className="h-14 w-14 rounded-2xl border-2 border-[#ffd76a] object-cover shadow-lg"
      />
    </InteractiveBird>
  );
}

export function UvSunglassesBird() {
  return (
    <InteractiveBird powerClass="bird-bounce" powerLabel="💥 ฮึบ! กันแดด">
      <img
        src="/birds/hero-red.jpg"
        alt="Red นกแดง"
        className="h-14 w-14 rounded-2xl border-2 border-[#ffd76a] object-cover shadow-md"
      />
    </InteractiveBird>
  );
}

export function WindBlackBird() {
  return (
    <InteractiveBird powerClass="bird-explode" powerLabel="💣 ตูม!!">
      <img
        src="/birds/bomb.jpg"
        alt="Bomb นกดำระเบิด"
        className="h-14 w-14 rounded-2xl border-2 border-[#ff8ae2] object-cover shadow-md"
      />
    </InteractiveBird>
  );
}

export function HumidityBlueBirds() {
  return (
    <InteractiveBird powerClass="bird-split" powerLabel="✨ แตกตัว 3!">
      <img
        src="/birds/blues.jpg"
        alt="The Blues แก๊งนกฟ้า"
        className="h-14 w-14 rounded-2xl border-2 border-[#86d4ff] object-cover shadow-md"
      />
    </InteractiveBird>
  );
}

export function SunsetWhiteBird() {
  return (
    <InteractiveBird powerClass="bird-bounce" powerLabel="🥚 ปล่อยไข่!">
      <svg width="52" height="52" viewBox="0 0 64 64" fill="none" className="shrink-0">
        <ellipse cx="32" cy="36" rx="20" ry="22" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3.5" />
        <ellipse cx="22" cy="38" rx="4" ry="2.5" fill="#FCA5A5" />
        <ellipse cx="42" cy="38" rx="4" ry="2.5" fill="#FCA5A5" />
        <circle cx="24" cy="30" r="4.5" fill="#FFF" stroke="#0F172A" strokeWidth="2.5" />
        <circle cx="40" cy="30" r="4.5" fill="#FFF" stroke="#0F172A" strokeWidth="2.5" />
        <circle cx="25" cy="30" r="2" fill="#0F172A" />
        <circle cx="39" cy="30" r="2" fill="#0F172A" />
        <path d="M27 36 L37 36 L32 43 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    </InteractiveBird>
  );
}
