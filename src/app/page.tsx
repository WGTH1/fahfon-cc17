"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import {
  CloudRain,
  Droplet,
  Loader2,
  MapPin,
  Moon,
  Navigation,
  Search,
  Sun,
  Thermometer,
  Wind,
} from "lucide-react";
import {
  DEFAULT_LOCATION,
  describeWeatherCode,
  fetchWeather,
  reverseGeocode,
  searchLocations,
} from "@/lib/weather";
import { LocationInfo, WeatherData } from "@/lib/types";
import { WeatherIcon } from "@/components/WeatherIcon";
import { DetailCards } from "@/components/DetailCards";
import { CommunityReports } from "@/components/CommunityReports";
import { SpaceBirdsBackground } from "@/components/SpaceBirdsBackground";
import {
  PeekingYellowBird,
  SlingshotLogoIcon,
} from "@/components/BirdMascots";

// โหลดนกแดง 3D เฉพาะฝั่ง Browser (ป้องกัน SSR error ของ WebGL/Three.js)
const HeroRedBird3D = dynamic(() => import("@/components/HeroRedBird3D"), {
  ssr: false,
});

// โหลดแผนที่เฉพาะฝั่ง Browser (ป้องกัน SSR error ของ Leaflet)
const RadarMap = dynamic(() => import("@/components/RadarMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[280px] w-full items-center justify-center rounded-[26px] border border-sky-200/70 bg-sky-100/80 text-sm text-sky-700 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300 lg:h-full">
      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      กำลังโหลดแผนที่เรดาร์ฝน...
    </div>
  ),
});

type ActiveTab = "today" | "radar" | "weekly";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("today");
  const [darkMode, setDarkMode] = useState(false);
  const [location, setLocation] = useState<LocationInfo>(DEFAULT_LOCATION);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ค้นหาสถานที่
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<LocationInfo[]>([]);
  const [searching, setSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);

  // สลับ Dark Mode บนแท็ก <html>
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // โหลดข้อมูลอากาศจริงทุกครั้งที่เปลี่ยนสถานที่
  const loadWeather = useCallback(async (loc: LocationInfo) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeather(loc);
      setWeather(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "เกิดข้อผิดพลาดในการโหลดข้อมูล");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWeather(location);
  }, [location, loadWeather]);

  // พยายามจับตำแหน่งปัจจุบัน (GPS) อัตโนมัติตอนเปิดเว็บครั้งแรก
  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const loc = await reverseGeocode(pos.coords.latitude, pos.coords.longitude);
          setLocation(loc);
        } catch {
          // ถ้าแปลงชื่อไม่สำเร็จ ใช้ค่าเริ่มต้นต่อไป
        }
      },
      () => {
        // ถ้าผู้ใช้ไม่อนุญาต GPS ให้ใช้ค่าเริ่มต้น (พะโต๊ะ, ชุมพร) แทน
      },
      { timeout: 8000 }
    );
  }, []);

  // ค้นหาแบบ debounce
  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const list = await searchLocations(query);
        setResults(list);
        setShowDropdown(true);
      } finally {
        setSearching(false);
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [query]);

  // จับตำแหน่งปัจจุบันด้วย GPS
  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      setError("เบราว์เซอร์นี้ไม่รองรับการระบุตำแหน่ง GPS");
      return;
    }
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const loc = await reverseGeocode(pos.coords.latitude, pos.coords.longitude);
          setLocation(loc);
          setQuery("");
          setShowDropdown(false);
        } finally {
          setGpsLoading(false);
        }
      },
      () => {
        setError("ไม่สามารถเข้าถึงตำแหน่ง GPS ได้ กรุณาอนุญาตการเข้าถึงตำแหน่ง");
        setGpsLoading(false);
      },
      { timeout: 10000 }
    );
  };

  const selectLocation = (loc: LocationInfo) => {
    setLocation(loc);
    setQuery("");
    setShowDropdown(false);
  };

  const currentDesc = weather ? describeWeatherCode(weather.current.weatherCode) : null;

  return (
    <div className="cc17-bg relative min-h-screen overflow-x-clip text-white transition-colors duration-300">
      {/* พื้นหลังอวกาศมีชีวิต: ดาวระยิบระยับ + น้องนกบินเล่น */}
      <SpaceBirdsBackground />

      {/* แถบเมนูแบบ Glass Pill ลอยสไตล์ egco.clickcamp17.com */}
      <header className="sticky top-0 z-30 px-4 pt-3 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 rounded-full border-[1.5px] border-white/45 bg-[#542e96]/70 px-5 py-2.5 shadow-[0_10px_28px_rgba(18,6,46,0.35)] backdrop-blur-md">
          {/* โลโก้ + เมนู */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => {
                setActiveTab("today");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-center gap-2 transition hover:scale-105"
              title="กลับหน้าหลัก"
            >
              <img
                src="/logo-cc17.webp"
                alt="ClickCamp 17"
                className="h-10 w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
              />
            </button>

            <nav className="hidden items-center gap-5 text-sm font-medium sm:flex">
              {(
                [
                  { id: "today", label: "วันนี้" },
                  { id: "radar", label: "เรดาร์ฝน" },
                  { id: "weekly", label: "รายสัปดาห์" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative rounded-full px-3.5 py-1.5 transition ${
                    activeTab === tab.id
                      ? "bg-[#ffd76a] font-bold text-[#2a0f63] shadow-[0_0_0_3px_rgba(255,215,106,0.28)]"
                      : "text-white/85 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* ช่องค้นหา + GPS + Dark Mode */}
          <div className="flex flex-1 items-center justify-end gap-2 sm:flex-initial">
            <div className="relative w-full max-w-[260px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => results.length > 0 && setShowDropdown(true)}
                onBlur={() => setTimeout(() => setShowDropdown(false), 180)}
                placeholder="ค้นหาสถานที่"
                className="w-full rounded-full border border-slate-200 bg-slate-100/80 py-2 pl-9 pr-4 text-sm text-slate-800 outline-none transition focus:border-blue-400 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-sky-500"
              />
              {showDropdown && (query.trim().length >= 2 || results.length > 0) && (
                <div className="absolute left-0 right-0 top-11 z-40 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900">
                  {searching ? (
                    <div className="flex items-center gap-2 px-4 py-3 text-xs text-slate-500">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      กำลังค้นหา...
                    </div>
                  ) : results.length === 0 ? (
                    <div className="px-4 py-3 text-xs text-slate-500">ไม่พบสถานที่ที่ค้นหา</div>
                  ) : (
                    results.map((item, i) => (
                      <button
                        key={`${item.latitude}-${item.longitude}-${i}`}
                        onMouseDown={() => selectLocation(item)}
                        className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm transition hover:bg-sky-50 dark:hover:bg-slate-800"
                      >
                        <MapPin className="h-4 w-4 shrink-0 text-blue-500" />
                        <div className="min-w-0 truncate">
                          <span className="font-medium text-slate-800 dark:text-slate-100">
                            {item.name}
                          </span>
                          {(item.admin1 || item.country) && (
                            <span className="ml-1.5 text-xs text-slate-500 dark:text-slate-400">
                              {[item.admin1, item.country].filter(Boolean).join(", ")}
                            </span>
                          )}
                        </div>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            <button
              onClick={handleLocateMe}
              disabled={gpsLoading}
              title="ใช้ตำแหน่งปัจจุบัน (GPS)"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-600 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {gpsLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Navigation className="h-4 w-4" />
              )}
            </button>

            <button
              onClick={() => setDarkMode((d) => !d)}
              title="สลับโหมดมืด/สว่าง"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-400"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* เมนูแท็บสำหรับมือถือ */}
        <div className="flex border-t border-slate-200/70 sm:hidden dark:border-slate-800">
          {(
            [
              { id: "today", label: "วันนี้" },
              { id: "radar", label: "เรดาร์ฝน" },
              { id: "weekly", label: "รายสัปดาห์" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2.5 text-center text-sm font-medium transition ${
                activeTab === tab.id
                  ? "border-b-2 border-blue-600 text-blue-600 dark:border-sky-400 dark:text-sky-400"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* เนื้อหาหลัก */}
      <main className="mx-auto max-w-7xl space-y-5 px-4 py-5 sm:px-6">
        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/50 dark:text-rose-300">
            {error}
          </div>
        )}

        {loading && !weather ? (
          <div className="flex min-h-[380px] flex-col items-center justify-center gap-3 rounded-[28px] bg-white/80 dark:bg-slate-900/70">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            <p className="text-sm text-slate-600 dark:text-slate-300">กำลังดึงข้อมูลสภาพอากาศล่าสุด...</p>
          </div>
        ) : weather ? (
          <>
            {/* แท็บวันนี้ */}
            {activeTab === "today" && (
              <>
                <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                  {/* Hero Weather Card */}
                  <div className="cc17-hero-card relative overflow-hidden rounded-[28px] p-7 text-white lg:col-span-7">
                    {/* ลวดลายบรรยากาศเมฆ/แสงแดด */}
                    <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-amber-200/20 blur-3xl" />
                    <div className="pointer-events-none absolute bottom-0 right-0 h-44 w-72 rounded-tl-full bg-lime-400/20 blur-2xl" />

                    {/* นกแดง 3D ใส่หมวกกันฝน (คลิกลากหมุนได้ 360°) */}
                    <div className="absolute bottom-6 right-2 z-20 hidden sm:block md:right-6">
                      <HeroRedBird3D />
                    </div>

                    <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                      <div>
                        <div className="flex items-center gap-2 text-lg font-medium text-sky-50">
                          <MapPin className="h-5 w-5 text-sky-200" />
                          <span>
                            {weather.location.name}
                            {weather.location.admin1 ? `, ${weather.location.admin1}` : ""}
                          </span>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-5">
                          <div className="text-7xl font-bold leading-none tracking-tight sm:text-8xl">
                            {weather.current.temperature}
                            <span className="align-top text-4xl font-semibold text-sky-100">°C</span>
                          </div>
                          <div className="animate-float-slow">
                            <WeatherIcon
                              code={weather.current.weatherCode}
                              isDay={weather.current.isDay}
                              size={88}
                            />
                          </div>
                        </div>

                        <p className="mt-2 text-2xl font-medium text-sky-50">
                          {currentDesc?.label}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/20 pt-4 text-sm text-sky-50 sm:text-base">
                        <span className="flex items-center gap-1.5">
                          <Wind className="h-4 w-4 text-sky-200" />
                          {weather.current.windSpeed} กม./ชม.
                        </span>
                        <span className="text-white/40">|</span>
                        <span className="flex items-center gap-1.5">
                          <Droplet className="h-4 w-4 text-sky-200" />
                          {weather.current.humidity}%
                        </span>
                        <span className="text-white/40">|</span>
                        <span className="flex items-center gap-1.5">
                          <Thermometer className="h-4 w-4 text-sky-200" />
                          รู้สึกเหมือน {weather.current.apparentTemperature}°C
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* แผนที่เรดาร์ฝนด้านขวา */}
                  <div className="lg:col-span-5">
                    <RadarMap location={weather.location} darkMode={darkMode} />
                  </div>
                </section>

                {/* พยากรณ์รายชั่วโมง */}
                <section className="moon-slab relative p-5 pt-7">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-end gap-2">
                      <h2 className="cc17-pill-title -mt-10 rounded-full px-5 py-1.5 text-base font-extrabold tracking-wide">
                        พยากรณ์รายชั่วโมง
                      </h2>
                      <div className="-mt-12 hidden sm:block">
                        <PeekingYellowBird />
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#5b2bb5]/12 px-4 py-1.5 text-sm font-semibold text-[#5b2fa8] dark:bg-white/10 dark:text-[#ffd76a]">
                      <CloudRain className="h-4 w-4" />
                      {weather.rainStopMessage}
                    </span>
                  </div>

                  <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
                    {weather.hourly.slice(0, 8).map((item, idx) => {
                      const isNow = idx === 0;
                      return (
                        <div
                          key={item.time}
                          className={`flex min-w-[96px] flex-1 flex-col items-center rounded-2xl px-3 py-4 transition ${
                            isNow
                              ? "border border-sky-200 bg-sky-100/90 shadow-sm dark:border-sky-700 dark:bg-sky-900/40"
                              : "hover:bg-slate-50 dark:hover:bg-slate-800/70"
                          }`}
                        >
                          <span
                            className={`text-sm ${
                              isNow
                                ? "font-bold text-slate-900 dark:text-white"
                                : "font-medium text-slate-600 dark:text-slate-300"
                            }`}
                          >
                            {item.hourLabel}
                          </span>
                          <div className="my-2">
                            <WeatherIcon code={item.weatherCode} isDay={item.isDay} size={46} />
                          </div>
                          <span className="text-2xl font-bold text-slate-900 dark:text-white">
                            {item.temperature}°
                          </span>
                          <span className="mt-1 flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-sky-400">
                            <Droplet className="h-3 w-3" />
                            {item.precipProbability}%
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* 4 การ์ดรายละเอียดด้านล่าง */}
                {weather.daily[0] && (
                  <DetailCards current={weather.current} today={weather.daily[0]} />
                )}

                {/* กระดานรายงานอากาศจากเพื่อน ๆ (Supabase จริง) */}
                <CommunityReports location={weather.location} />
              </>
            )}

            {/* แท็บเรดาร์ฝนแบบเต็ม */}
            {activeTab === "radar" && (
              <section className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                    เรดาร์ฝนแบบเรียลไทม์ — {weather.location.name}
                  </h1>
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    ข้อมูลแผนที่ฝนจาก RainViewer API (กดปุ่มเล่นเพื่อดูทิศทางกลุ่มฝน)
                  </span>
                </div>
                <RadarMap
                  location={weather.location}
                  darkMode={darkMode}
                  heightClass="h-[520px]"
                />
              </section>
            )}

            {/* แท็บพยากรณ์ล่วงหน้า 7 วัน */}
            {activeTab === "weekly" && (
              <section className="moon-slab p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                    พยากรณ์อากาศ 7 วันล่วงหน้า
                  </h1>
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {weather.location.name}
                    {weather.location.admin1 ? `, ${weather.location.admin1}` : ""}
                  </span>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {weather.daily.map((day) => {
                    const desc = describeWeatherCode(day.weatherCode);
                    return (
                      <div
                        key={day.date}
                        className="flex flex-wrap items-center justify-between gap-4 py-4 transition hover:bg-sky-50/50 sm:px-3 dark:hover:bg-slate-800/50"
                      >
                        <div className="flex w-28 items-center gap-2">
                          <span className="text-base font-bold text-slate-900 dark:text-white">
                            {day.dayLabel}
                          </span>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            {day.dateLabel}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <WeatherIcon code={day.weatherCode} isDay size={40} />
                          <span className="w-32 text-sm text-slate-700 dark:text-slate-200">
                            {desc.label}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 text-sm font-medium text-blue-600 dark:text-sky-400">
                          <Droplet className="h-4 w-4" />
                          <span>{day.precipProbability}%</span>
                        </div>

                        <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                          <span className="flex items-center gap-1">
                            <Wind className="h-3.5 w-3.5" />
                            {day.windSpeedMax} กม./ชม.
                          </span>
                          <span className="flex items-center gap-1">
                            <Sun className="h-3.5 w-3.5 text-amber-500" />
                            UV {day.uvIndexMax}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-base font-bold">
                          <span className="text-slate-400 dark:text-slate-500">{day.tempMin}°</span>
                          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                            <div className="h-full w-full bg-gradient-to-r from-sky-400 via-amber-400 to-orange-500" />
                          </div>
                          <span className="text-slate-900 dark:text-white">{day.tempMax}°</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}
          </>
        ) : null}

        {/* ป้ายสปอนเซอร์ ClickCamp 17 (Presented by) */}
        <section className="pt-4">
          <div className="cc17-sponsors-plate mx-auto max-w-4xl px-6 py-5 text-center">
            <p className="mb-4 font-[family-name:var(--font-display)] text-xs font-extrabold uppercase tracking-[0.18em] text-[#5b2fa8]">
              Presented by
            </p>
            <div className="grid grid-cols-2 items-center justify-items-center gap-6 sm:grid-cols-4">
              <a
                href="https://www.exxonmobil.co.th/"
                target="_blank"
                rel="noopener noreferrer"
                title="ไปยังเว็บไซต์ ExxonMobil Thailand"
                className="transition hover:scale-110"
              >
                <img
                  src="https://egco.clickcamp17.com/assets/img/sponsor-exxonmobil.png"
                  alt="ExxonMobil"
                  className="h-10 w-auto object-contain"
                />
              </a>
              <a
                href="https://www.egat.co.th/"
                target="_blank"
                rel="noopener noreferrer"
                title="ไปยังเว็บไซต์ กฟผ. (EGAT)"
                className="transition hover:scale-110"
              >
                <img
                  src="https://egco.clickcamp17.com/assets/img/sponsor-egat.png"
                  alt="กฟผ. — การไฟฟ้าฝ่ายผลิตแห่งประเทศไทย"
                  className="h-12 w-auto object-contain"
                />
              </a>
              <a
                href="https://www.nongpho.com/"
                target="_blank"
                rel="noopener noreferrer"
                title="ไปยังเว็บไซต์ หนองโพ (NONGPHO)"
                className="transition hover:scale-110"
              >
                <img
                  src="https://egco.clickcamp17.com/assets/img/sponsor-nongpho.jpg"
                  alt="หนองโพ (NONGPHO)"
                  className="h-11 w-auto rounded-md object-contain"
                />
              </a>
              <a
                href="https://www.camphub.in.th/"
                target="_blank"
                rel="noopener noreferrer"
                title="ไปยังเว็บไซต์ Camp Hub"
                className="transition hover:scale-110"
              >
                <img
                  src="https://egco.clickcamp17.com/assets/img/sponsor-camphub.png"
                  alt="Camp Hub"
                  className="h-10 w-auto object-contain"
                />
              </a>
            </div>
          </div>
        </section>

        <footer className="pb-6 pt-3 text-center text-xs text-[#e4cdf8]">
          ฟ้าฝน · ClickCamp 17
        </footer>
      </main>
    </div>
  );
}
