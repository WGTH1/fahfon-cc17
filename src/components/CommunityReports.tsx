"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2, MessageSquarePlus, Send, Trash2 } from "lucide-react";
import { supabase, WeatherReportRow } from "@/lib/supabase";
import { LocationInfo } from "@/lib/types";

const CONDITIONS = [
  { label: "ฝนตกแล้ว", emoji: "🌧️" },
  { label: "แดดแรงมาก", emoji: "☀️" },
  { label: "ลมแรง", emoji: "💨" },
  { label: "อากาศสบาย", emoji: "😊" },
];

// การ์ด "รายงานอากาศจากเพื่อน ๆ" เชื่อมต่อ Supabase จริง
export function CommunityReports({ location }: { location: LocationInfo }) {
  const [reports, setReports] = useState<WeatherReportRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [condition, setCondition] = useState(CONDITIONS[0].label);
  const [nickname, setNickname] = useState("");
  const [note, setNote] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [confirmTarget, setConfirmTarget] = useState<WeatherReportRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadReports = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from("weather_reports")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(8);

    if (!error && data) {
      setReports(data as WeatherReportRow[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setFeedback("ยังไม่ได้ตั้งค่า Supabase (.env.local)");
      return;
    }
    setSubmitting(true);
    setFeedback(null);
    const locLabel = [location.name, location.admin1].filter(Boolean).join(", ");
    const { error } = await supabase.from("weather_reports").insert({
      location_name: locLabel,
      latitude: location.latitude,
      longitude: location.longitude,
      condition,
      note: note.trim() || null,
      nickname: nickname.trim() || "ชาวค่าย ClickCamp 17",
    });

    if (error) {
      setFeedback("ส่งรายงานไม่สำเร็จ ลองใหม่อีกครั้งนะครับ");
    } else {
      setNote("");
      setFeedback("ส่งรายงานเรียบร้อยแล้ว! ขอบคุณมากครับ 🎉");
      await loadReports();
    }
    setSubmitting(false);
  };

  // ยืนยันการลบรายงานออกจาก Supabase ผ่าน Modal สวย ๆ
  const handleConfirmDelete = async () => {
    if (!supabase || !confirmTarget) return;
    setDeleting(true);
    const { error } = await supabase
      .from("weather_reports")
      .delete()
      .eq("id", confirmTarget.id);
    if (!error) {
      setReports((prev) => prev.filter((r) => r.id !== confirmTarget.id));
      setFeedback("ลบรายงานเรียบร้อยแล้ว");
    } else {
      setFeedback("ลบรายงานไม่สำเร็จ ลองใหม่อีกครั้งนะครับ");
    }
    setDeleting(false);
    setConfirmTarget(null);
  };

  return (
    <section className="moon-slab p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MessageSquarePlus className="h-5 w-5 text-[#5b2fa8] dark:text-[#ffd76a]" />
          <h2 className="text-lg font-bold text-[#2a0f63] dark:text-white">
            รายงานอากาศจากเพื่อน ๆ
          </h2>
        </div>
        <span className="rounded-full bg-[#5b2bb5]/10 px-3 py-1 text-xs font-semibold text-[#5b2fa8] dark:bg-white/10 dark:text-[#e4cdf8]">
          ตำแหน่ง: {location.name}
        </span>
      </div>

      {/* ฟอร์มส่งรายงานอากาศ */}
      <form onSubmit={handleSubmit} className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="flex flex-wrap gap-2 md:col-span-5">
          {CONDITIONS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setCondition(item.label)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                condition === item.label
                  ? "bg-[#5b2bb5] text-white shadow-sm"
                  : "bg-[#5b2bb5]/10 text-[#5b2fa8] hover:bg-[#5b2bb5]/20 dark:bg-white/10 dark:text-white"
              }`}
            >
              {item.emoji} {item.label}
            </button>
          ))}
        </div>

        <input
          type="text"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          placeholder="ชื่อเล่น (ไม่ใส่ก็ได้)"
          maxLength={40}
          className="rounded-xl border border-[#5b2fa8]/25 bg-white px-3 py-2 text-sm text-[#2a0f63] outline-none focus:border-[#5b2bb5] md:col-span-2 dark:border-white/20 dark:bg-white/10 dark:text-white"
        />

        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="บอกสภาพอากาศแถวนี้สั้น ๆ..."
          maxLength={120}
          className="rounded-xl border border-[#5b2fa8]/25 bg-white px-3 py-2 text-sm text-[#2a0f63] outline-none focus:border-[#5b2bb5] md:col-span-3 dark:border-white/20 dark:bg-white/10 dark:text-white"
        />

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7a45cf] to-[#b04bf0] px-4 py-2 text-sm font-bold text-white shadow transition hover:opacity-95 disabled:opacity-60 md:col-span-2"
        >
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          ส่งรายงาน
        </button>
      </form>

      {feedback && (
        <p className="mb-4 text-xs font-semibold text-[#5b2fa8] dark:text-[#ffd76a]">
          {feedback}
        </p>
      )}

      {/* รายการรายงานล่าสุด */}
      {loading ? (
        <div className="flex items-center gap-2 text-sm text-[#5b2fa8]/70 dark:text-white/60">
          <Loader2 className="h-4 w-4 animate-spin" /> กำลังโหลดรายงานจากฐานข้อมูล...
        </div>
      ) : reports.length === 0 ? (
        <p className="rounded-2xl bg-[#5b2bb5]/5 p-4 text-center text-sm text-[#5b2fa8]/80 dark:bg-white/5 dark:text-white/70">
          ยังไม่มีรายงานอากาศเลย — เป็นคนแรกที่แจ้งข่าวให้เพื่อน ๆ กัน! 🐦✨
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {reports.map((r) => (
            <div
              key={r.id}
              className="rounded-2xl border border-[#5b2fa8]/15 bg-white/80 p-3.5 text-sm shadow-sm dark:border-white/10 dark:bg-white/5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[#5b2fa8] dark:text-[#ffd76a]">{r.condition}</span>
                <span className="text-[11px] text-slate-500 dark:text-white/50">
                  {new Date(r.created_at).toLocaleTimeString("th-TH", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
              <div className="mt-1 text-xs font-semibold text-slate-700 dark:text-white/85">
                {r.location_name}
              </div>
              {r.note && (
                <p className="mt-1 text-xs text-slate-600 dark:text-white/70">“{r.note}”</p>
              )}
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400 dark:text-white/45">
                <span>โดย {r.nickname}</span>
                <button
                  type="button"
                  onClick={() => setConfirmTarget(r)}
                  title="ลบรายงานนี้"
                  className="rounded-md p-1 text-slate-400 transition hover:bg-rose-100 hover:text-rose-600 dark:hover:bg-rose-900/40 dark:hover:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal ยืนยันการลบธีม ClickCamp 17 */}
      {confirmTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140633]/70 p-4 backdrop-blur-sm"
          onClick={() => !deleting && setConfirmTarget(null)}
        >
          <div
            className="w-full max-w-sm rounded-[26px] border border-[#e4cdf8]/50 bg-gradient-to-br from-[#3d1a85] to-[#2a0f63] p-6 text-center text-white shadow-[0_24px_60px_rgba(10,3,28,0.6)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/20 text-rose-300 ring-4 ring-rose-500/15">
              <Trash2 className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white">ยืนยันการลบรายงาน?</h3>
            <p className="mt-1.5 text-sm text-[#e4cdf8]/90">
              “{confirmTarget.condition}” · {confirmTarget.location_name}
            </p>
            <p className="mt-1 text-xs text-white/60">ลบแล้วไม่สามารถกู้คืนได้นะครับ</p>

            <div className="mt-5 flex gap-3">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setConfirmTarget(null)}
                className="flex-1 rounded-full border border-white/25 bg-white/10 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20 disabled:opacity-50"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 py-2.5 text-sm font-bold text-white shadow-lg transition hover:brightness-110 disabled:opacity-60"
              >
                {deleting && <Loader2 className="h-4 w-4 animate-spin" />}
                ลบทันที
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
