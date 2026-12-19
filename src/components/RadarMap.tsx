"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Plus, Minus } from "lucide-react";
import { fetchRadarFrames } from "@/lib/weather";
import { LocationInfo, RadarFrame } from "@/lib/types";

interface RadarMapProps {
  location: LocationInfo;
  darkMode: boolean;
  heightClass?: string;
}

// แผนที่เรดาร์ฝนจริงด้วย Leaflet + RainViewer API (โหลดเฉพาะฝั่ง Browser)
export default function RadarMap({ location, darkMode, heightClass = "h-[280px] lg:h-full" }: RadarMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);
  const baseLayerRef = useRef<import("leaflet").TileLayer | null>(null);
  const radarLayerRef = useRef<import("leaflet").TileLayer | null>(null);
  const markerRef = useRef<import("leaflet").CircleMarker | null>(null);

  const [host, setHost] = useState("https://tilecache.rainviewer.com");
  const [frames, setFrames] = useState<RadarFrame[]>([]);
  const [frameIdx, setFrameIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [leafletLib, setLeafletLib] = useState<typeof import("leaflet") | null>(null);

  // โหลด Leaflet และดึงรายการเฟรมเรดาร์ฝน
  useEffect(() => {
    let active = true;
    import("leaflet").then((L) => {
      if (active) setLeafletLib(L);
    });
    fetchRadarFrames()
      .then((res) => {
        if (!active) return;
        setHost(res.host);
        setFrames(res.frames);
        setFrameIdx(Math.max(0, res.frames.length - 1));
      })
      .catch(() => {
        // กรณีโหลดเรดาร์ไม่สำเร็จ แผนที่ฐานยังใช้งานได้
      });
    return () => {
      active = false;
    };
  }, []);

  // สร้างแผนที่ครั้งแรก
  useEffect(() => {
    if (!leafletLib || !mapContainerRef.current || mapRef.current) return;

    const map = leafletLib.map(mapContainerRef.current, {
      center: [location.latitude, location.longitude],
      zoom: 8,
      zoomControl: false,
      attributionControl: false,
    });

    const tileUrl = darkMode
      ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

    baseLayerRef.current = leafletLib.tileLayer(tileUrl, { maxZoom: 18 }).addTo(map);
    markerRef.current = leafletLib
      .circleMarker([location.latitude, location.longitude], {
        radius: 7,
        fillColor: "#2563EB",
        color: "#FFFFFF",
        weight: 3,
        opacity: 1,
        fillOpacity: 1,
      })
      .addTo(map)
      .bindTooltip(location.name, {
        permanent: true,
        direction: "right",
        offset: [10, 0],
        className: "fahfon-marker-label",
      });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      radarLayerRef.current = null;
    };
  }, [leafletLib]); // eslint-disable-line react-hooks/exhaustive-deps

  // อัปเดตตำแหน่งแผนที่เมื่อเปลี่ยนสถานที่
  useEffect(() => {
    if (!mapRef.current || !markerRef.current) return;
    mapRef.current.setView([location.latitude, location.longitude], mapRef.current.getZoom(), {
      animate: true,
    });
    markerRef.current.setLatLng([location.latitude, location.longitude]);
    markerRef.current.setTooltipContent(location.name);
  }, [location]);

  // สลับแผนที่ฐานตามโหมด Dark/Light
  useEffect(() => {
    if (!leafletLib || !mapRef.current) return;
    if (baseLayerRef.current) {
      mapRef.current.removeLayer(baseLayerRef.current);
    }
    const tileUrl = darkMode
      ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
    baseLayerRef.current = leafletLib.tileLayer(tileUrl, { maxZoom: 18 }).addTo(mapRef.current);
    baseLayerRef.current.bringToBack();
  }, [darkMode, leafletLib]);

  // อัปเดตชั้นเรดาร์ฝนตามเฟรมที่เลือก
  useEffect(() => {
    if (!leafletLib || !mapRef.current || frames.length === 0) return;
    const frame = frames[frameIdx];
    if (!frame) return;

    if (radarLayerRef.current) {
      mapRef.current.removeLayer(radarLayerRef.current);
    }
    radarLayerRef.current = leafletLib
      .tileLayer(`${host}${frame.path}/256/{z}/{x}/{y}/2/1_1.png`, {
        opacity: 0.65,
        maxNativeZoom: 7,
        maxZoom: 18,
      })
      .addTo(mapRef.current);
  }, [frameIdx, frames, host, leafletLib]);

  // เล่นแอนิเมชันเรดาร์ฝนอัตโนมัติ
  useEffect(() => {
    if (!isPlaying || frames.length === 0) return;
    const timer = setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % frames.length);
    }, 800);
    return () => clearInterval(timer);
  }, [isPlaying, frames.length]);

  const currentFrameTime = frames[frameIdx]
    ? new Date(frames[frameIdx].time * 1000).toLocaleTimeString("th-TH", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      })
    : "--:--";

  return (
    <div className={`relative w-full overflow-hidden rounded-[26px] border border-sky-200/70 bg-sky-100 shadow-lg shadow-sky-900/5 dark:border-slate-700/70 dark:bg-slate-800 ${heightClass}`}>
      <div ref={mapContainerRef} className="h-full w-full z-0" />

      {/* ป้ายหัวข้อด้านบนซ้าย */}
      <div className="pointer-events-none absolute left-4 top-3 z-10 rounded-full bg-white/80 px-3.5 py-1 text-base font-semibold text-slate-800 shadow-sm backdrop-blur-md dark:bg-slate-900/75 dark:text-slate-100">
        เรดาร์ฝน
      </div>

      {/* ปุ่มซูมด้านขวา */}
      <div className="absolute right-3 top-1/2 z-10 flex -translate-y-1/2 flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white/95 shadow-md dark:border-slate-700 dark:bg-slate-900/90">
        <button
          onClick={() => mapRef.current?.zoomIn()}
          className="p-2 text-slate-700 transition hover:bg-sky-50 dark:text-slate-200 dark:hover:bg-slate-800"
          aria-label="ซูมเข้า"
        >
          <Plus className="h-4 w-4" />
        </button>
        <div className="h-px bg-slate-200 dark:bg-slate-700" />
        <button
          onClick={() => mapRef.current?.zoomOut()}
          className="p-2 text-slate-700 transition hover:bg-sky-50 dark:text-slate-200 dark:hover:bg-slate-800"
          aria-label="ซูมออก"
        >
          <Minus className="h-4 w-4" />
        </button>
      </div>

      {/* แถบควบคุมเล่น/เลื่อนเวลาเรดาร์ฝนด้านล่าง */}
      <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center gap-3 rounded-full bg-white/92 px-2.5 py-2 shadow-lg backdrop-blur-md dark:bg-slate-900/90">
        <button
          onClick={() => setIsPlaying((p) => !p)}
          disabled={frames.length === 0}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white shadow transition hover:bg-blue-700 disabled:opacity-50"
          aria-label={isPlaying ? "หยุดเล่นเรดาร์" : "เล่นเรดาร์"}
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
        </button>
        <span className="min-w-[46px] text-sm font-semibold tabular-nums text-slate-700 dark:text-slate-200">
          {currentFrameTime}
        </span>
        <input
          type="range"
          min={0}
          max={Math.max(0, frames.length - 1)}
          value={frameIdx}
          onChange={(e) => {
            setIsPlaying(false);
            setFrameIdx(Number(e.target.value));
          }}
          className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-sky-200 accent-blue-600 dark:bg-slate-700"
          aria-label="เลื่อนเวลาเรดาร์ฝน"
        />
      </div>
    </div>
  );
}
