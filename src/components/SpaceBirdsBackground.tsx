"use client";

// พื้นหลังอวกาศมีชีวิต: ดาววิบวับ + น้องนก Angry Birds ลอยบินเล่นเบา ๆ ด้านหลัง (ไม่บังการคลิก)
const STARS = [
  { top: "8%", left: "10%", size: 4, delay: "0s" },
  { top: "14%", left: "28%", size: 3, delay: "0.7s" },
  { top: "6%", left: "54%", size: 5, delay: "1.2s" },
  { top: "18%", left: "78%", size: 3, delay: "0.4s" },
  { top: "26%", left: "92%", size: 4, delay: "1.9s" },
  { top: "42%", left: "6%", size: 3, delay: "0.9s" },
  { top: "55%", left: "94%", size: 5, delay: "1.5s" },
  { top: "68%", left: "14%", size: 4, delay: "2.1s" },
  { top: "78%", left: "82%", size: 3, delay: "0.6s" },
  { top: "88%", left: "40%", size: 4, delay: "1.1s" },
  { top: "34%", left: "48%", size: 3, delay: "2.4s" },
  { top: "62%", left: "66%", size: 3, delay: "0.2s" },
];

const FLYING_BIRDS = [
  { src: "/birds/hero-red.jpg", top: "14%", duration: "28s", delay: "-4s", size: "h-10 w-10" },
  { src: "/birds/chuck.jpg", top: "38%", duration: "22s", delay: "-12s", size: "h-9 w-9" },
  { src: "/birds/blues.jpg", top: "62%", duration: "34s", delay: "-20s", size: "h-9 w-9" },
  { src: "/birds/bomb.jpg", top: "82%", duration: "30s", delay: "-8s", size: "h-10 w-10" },
];

export function SpaceBirdsBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* ดาวระยิบระยับ */}
      {STARS.map((s, i) => (
        <span
          key={i}
          className="star-twinkle absolute rounded-full bg-[#fff6c2] shadow-[0_0_8px_#ffd76a]"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
          }}
        />
      ))}

      {/* น้องนกบินเล่นข้ามท้องฟ้าอวกาศแบบนุ่ม ๆ */}
      {FLYING_BIRDS.map((b, i) => (
        <div
          key={i}
          className="bird-fly-track absolute left-0 opacity-25"
          style={{
            top: b.top,
            animationDuration: b.duration,
            animationDelay: b.delay,
          }}
        >
          <img
            src={b.src}
            alt=""
            className={`${b.size} rounded-full border border-[#ffd76a]/60 object-cover shadow-[0_0_12px_rgba(255,215,106,0.35)]`}
          />
        </div>
      ))}
    </div>
  );
}
