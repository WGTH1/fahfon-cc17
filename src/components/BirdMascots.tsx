"use client";

// ตัวละครการ์ตูนนกสไตล์ Angry Birds (วาดด้วย SVG เอง สดใส คมชัด โหลดไว!)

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
    <svg width="56" height="50" viewBox="0 0 64 56" fill="none" className="drop-shadow-[0_3px_0_rgba(15,23,42,0.3)]">
      {/* หงอน */}
      <path d="M28 12 L22 2 L32 8 L36 0 L38 12 Z" fill="#0F172A" />
      {/* ตัวสามเหลี่ยมเหลือง */}
      <path d="M32 10 L58 54 L6 54 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" />
      {/* ตา */}
      <circle cx="24" cy="36" r="5" fill="#FFF" stroke="#0F172A" strokeWidth="2.5" />
      <circle cx="40" cy="36" r="5" fill="#FFF" stroke="#0F172A" strokeWidth="2.5" />
      <circle cx="26" cy="36" r="2" fill="#0F172A" />
      <circle cx="38" cy="36" r="2" fill="#0F172A" />
      {/* คิ้ว */}
      <path d="M16 28 L32 33 L48 28" stroke="#9A3412" strokeWidth="4" strokeLinecap="round" />
      {/* ปาก */}
      <path d="M26 42 L38 42 L32 50 Z" fill="#F97316" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

export function UvSunglassesBird() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none" className="shrink-0">
      <circle cx="32" cy="36" r="22" fill="#DC2626" stroke="#0F172A" strokeWidth="3.5" />
      <ellipse cx="32" cy="50" rx="14" ry="7" fill="#FEF3C7" stroke="#0F172A" strokeWidth="2.5" />
      {/* แว่นกันแดดเท่ ๆ */}
      <rect x="14" y="25" width="16" height="11" rx="3" fill="#0F172A" />
      <rect x="34" y="25" width="16" height="11" rx="3" fill="#0F172A" />
      <line x1="30" y1="29" x2="34" y2="29" stroke="#0F172A" strokeWidth="3.5" />
      <line x1="17" y1="28" x2="23" y2="33" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
      <line x1="37" y1="28" x2="43" y2="33" stroke="#64748B" strokeWidth="2" strokeLinecap="round" />
      {/* ปาก */}
      <path d="M27 40 L37 40 L32 47 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

export function WindBlackBird() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none" className="shrink-0">
      {/* หงอนชนวน */}
      <path d="M30 14 Q34 6 38 10" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
      <circle cx="38" cy="10" r="3" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
      <circle cx="32" cy="36" r="21" fill="#1E293B" stroke="#0F172A" strokeWidth="3.5" />
      <ellipse cx="32" cy="48" rx="13" ry="7" fill="#64748B" />
      {/* ตา */}
      <circle cx="24" cy="30" r="5" fill="#FFF" stroke="#0F172A" strokeWidth="2.5" />
      <circle cx="40" cy="30" r="5" fill="#FFF" stroke="#0F172A" strokeWidth="2.5" />
      <circle cx="26" cy="30" r="2" fill="#0F172A" />
      <circle cx="42" cy="30" r="2" fill="#0F172A" />
      <path d="M16 23 L32 27 L48 23" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M28 38 L40 36 L34 45 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

export function HumidityBlueBirds() {
  return (
    <svg width="58" height="56" viewBox="0 0 64 64" fill="none" className="shrink-0">
      {/* นกฟ้าตัวบน */}
      <circle cx="32" cy="22" r="13" fill="#38BDF8" stroke="#0F172A" strokeWidth="3" />
      <circle cx="28" cy="21" r="3" fill="#FFF" stroke="#0F172A" strokeWidth="1.8" />
      <circle cx="36" cy="21" r="3" fill="#FFF" stroke="#0F172A" strokeWidth="1.8" />
      <path d="M29 25 L35 25 L32 29 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />
      {/* นกฟ้าซ้าย */}
      <circle cx="19" cy="43" r="12" fill="#0EA5E9" stroke="#0F172A" strokeWidth="3" />
      <circle cx="16" cy="42" r="2.8" fill="#FFF" stroke="#0F172A" strokeWidth="1.8" />
      <circle cx="22" cy="42" r="2.8" fill="#FFF" stroke="#0F172A" strokeWidth="1.8" />
      <path d="M16 46 L22 46 L19 49 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />
      {/* นกฟ้าขวา */}
      <circle cx="45" cy="43" r="12" fill="#0EA5E9" stroke="#0F172A" strokeWidth="3" />
      <circle cx="42" cy="42" r="2.8" fill="#FFF" stroke="#0F172A" strokeWidth="1.8" />
      <circle cx="48" cy="42" r="2.8" fill="#FFF" stroke="#0F172A" strokeWidth="1.8" />
      <path d="M42 46 L48 46 L45 49 Z" fill="#FACC15" stroke="#0F172A" strokeWidth="1.8" />
    </svg>
  );
}

export function SunsetWhiteBird() {
  return (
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
  );
}
