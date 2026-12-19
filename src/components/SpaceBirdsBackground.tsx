"use client";

// พื้นหลังอวกาศคลีน ๆ สไตล์ ClickCamp 17: ดาววิบวับเบา ๆ ไม่รกตา
const STARS = [
  { top: "8%", left: "10%", size: 4, delay: "0s" },
  { top: "14%", left: "28%", size: 3, delay: "0.7s" },
  { top: "6%", left: "54%", size: 5, delay: "1.2s" },
  { top: "18%", left: "78%", size: 3, delay: "0.4s" },
  { top: "26%", left: "92%", size: 4, delay: "1.9s" },
  { top: "42%", left: "6%", size: 3, delay: "0.9s" },
  { top: "55%", left: "94%", size: 5, delay: "1.5s" },
  { top: "34%", left: "48%", size: 3, delay: "2.4s" },
  { top: "62%", left: "66%", size: 3, delay: "0.2s" },
];

export function SpaceBirdsBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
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
    </div>
  );
}
