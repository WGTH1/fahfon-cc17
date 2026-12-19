// ฟังก์ชันเชื่อมต่อ API ฟรี (Open-Meteo + RainViewer) และแปลงข้อมูลเป็นภาษาไทย

import { LocationInfo, RadarFrame, WeatherData } from "./types";

// ค่าเริ่มต้นตามภาพตัวอย่าง: พะโต๊ะ, ชุมพร
export const DEFAULT_LOCATION: LocationInfo = {
  name: "พะโต๊ะ",
  admin1: "ชุมพร",
  country: "ประเทศไทย",
  latitude: 9.7867,
  longitude: 98.7869,
};

// แปลงรหัสสภาพอากาศ (WMO code) เป็นคำอธิบายภาษาไทยและประเภทไอคอน
export function describeWeatherCode(code: number): {
  label: string;
  kind: "sun" | "partly" | "cloud" | "fog" | "drizzle" | "rain" | "heavy-rain" | "thunder";
} {
  if (code === 0) return { label: "ท้องฟ้าแจ่มใส", kind: "sun" };
  if (code === 1 || code === 2) return { label: "มีเมฆบางส่วน", kind: "partly" };
  if (code === 3) return { label: "มีเมฆมาก", kind: "cloud" };
  if (code === 45 || code === 48) return { label: "มีหมอก", kind: "fog" };
  if (code === 51 || code === 53 || code === 55 || code === 56 || code === 57) {
    return { label: "ฝนปรอย ๆ", kind: "drizzle" };
  }
  if (code === 61 || code === 80) return { label: "ฝนตกเล็กน้อย", kind: "rain" };
  if (code === 63 || code === 81) return { label: "ฝนตกปานกลาง", kind: "rain" };
  if (code === 65 || code === 82 || code === 66 || code === 67) {
    return { label: "ฝนตกหนัก", kind: "heavy-rain" };
  }
  if (code >= 95) return { label: "พายุฝนฟ้าคะนอง", kind: "thunder" };
  return { label: "มีเมฆเป็นบางส่วน", kind: "partly" };
}

// แปลงองศาทิศทางลม เป็นชื่อทิศภาษาไทย + ตัวย่ออังกฤษ
export function getWindDirectionInfo(deg: number): { thai: string; abbr: string } {
  const dirs = [
    { thai: "ทิศเหนือ", abbr: "N" },
    { thai: "ทิศตะวันออกเฉียงเหนือ", abbr: "NE" },
    { thai: "ทิศตะวันออก", abbr: "E" },
    { thai: "ทิศตะวันออกเฉียงใต้", abbr: "SE" },
    { thai: "ทิศใต้", abbr: "S" },
    { thai: "ทิศตะวันตกเฉียงใต้", abbr: "SW" },
    { thai: "ทิศตะวันตก", abbr: "W" },
    { thai: "ทิศตะวันตกเฉียงเหนือ", abbr: "NW" },
  ];
  const idx = Math.round(((deg % 360) + 360) % 360 / 45) % 8;
  return dirs[idx];
}

// แปลงค่า UV เป็นระดับและคำแนะนำภาษาไทย
export function getUvAdvice(uv: number): {
  level: string;
  title: string;
  desc: string;
  badgeClass: string;
} {
  if (uv < 3) {
    return {
      level: "ต่ำ",
      title: "แสง UV ต่ำ",
      desc: "สามารถทำกิจกรรมกลางแจ้งได้สบาย ๆ ไม่ต้องกังวลมาก",
      badgeClass: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
    };
  }
  if (uv < 6) {
    return {
      level: "ปานกลาง",
      title: "แสง UV ปานกลาง",
      desc: "สามารถทำกิจกรรมกลางแจ้งได้ โดยใช้การป้องกันพื้นฐาน",
      badgeClass: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
    };
  }
  if (uv < 8) {
    return {
      level: "สูง",
      title: "แสง UV สูง",
      desc: "ควรทาครีมกันแดด ใส่หมวก หรือหลบแดดช่วงเที่ยงถึงบ่าย",
      badgeClass: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
    };
  }
  return {
    level: "สูงมาก",
    title: "แสง UV สูงมาก",
    desc: "หลีกเลี่ยงแดดจัดกลางแจ้งให้มากที่สุด และป้องกันผิวอย่างดี",
    badgeClass: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
  };
}

// แปลงความชื้นสัมพัทธ์เป็นข้อความสั้น ๆ
export function getHumidityLabel(humidity: number): string {
  if (humidity >= 75) return "ความชื้นสูง";
  if (humidity >= 45) return "ความชื้นสบาย";
  return "อากาศค่อนข้างแห้ง";
}

// ตัดเวลาจาก ISO string ให้เหลือ "HH:MM"
export function formatTimeHHMM(iso: string): string {
  const part = iso.split("T")[1];
  if (!part) return iso;
  return part.slice(0, 5);
}

// แปลงวันที่เป็นชื่อวันภาษาไทยแบบสั้น
function formatThaiDay(dateStr: string, index: number): { dayLabel: string; dateLabel: string } {
  const d = new Date(dateStr + "T00:00:00");
  const months = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
  const days = ["อา.", "จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส."];
  const dateLabel = `${d.getDate()} ${months[d.getMonth()]}`;
  if (index === 0) return { dayLabel: "วันนี้", dateLabel };
  if (index === 1) return { dayLabel: "พรุ่งนี้", dateLabel };
  return { dayLabel: days[d.getDay()], dateLabel };
}

// ดึงข้อมูลพยากรณ์อากาศจริงจาก Open-Meteo API (ฟรี ไม่ต้องใช้ API key)
export async function fetchWeather(location: LocationInfo): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    current:
      "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m",
    hourly:
      "temperature_2m,precipitation_probability,weather_code,is_day,uv_index",
    daily:
      "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max,wind_speed_10m_max",
    timezone: "Asia/Bangkok",
    forecast_days: "7",
  });

  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("ไม่สามารถดึงข้อมูลสภาพอากาศได้ในขณะนี้");
  }
  const data = await res.json();

  const currentTime: string = data.current.time;
  const currentHourPrefix = currentTime.slice(0, 13); // "YYYY-MM-DDTHH"

  // หา index ชั่วโมงปัจจุบันใน array hourly
  const hourlyTimes: string[] = data.hourly.time;
  let startIdx = hourlyTimes.findIndex((t) => t.startsWith(currentHourPrefix));
  if (startIdx < 0) startIdx = 0;

  const currentUv = Math.round((data.hourly.uv_index?.[startIdx] ?? data.daily.uv_index_max?.[0] ?? 0) * 10) / 10;

  const hourly = hourlyTimes.slice(startIdx, startIdx + 12).map((time, idx) => ({
    time,
    hourLabel: idx === 0 ? "ตอนนี้" : formatTimeHHMM(time),
    temperature: Math.round(data.hourly.temperature_2m[startIdx + idx]),
    weatherCode: data.hourly.weather_code[startIdx + idx],
    precipProbability: data.hourly.precipitation_probability[startIdx + idx] ?? 0,
    isDay: data.hourly.is_day[startIdx + idx] === 1,
  }));

  // สร้างข้อความสรุปฝนสั้น ๆ ให้เหมือนในภาพตัวอย่าง
  const isRainingNow =
    hourly[0]?.precipProbability >= 50 ||
    data.current.precipitation > 0 ||
    data.current.weather_code >= 51;
  let rainStopMessage = "ท้องฟ้าปลอดโปร่ง";
  if (isRainingNow) {
    const dryHour = hourly.slice(1).find((h) => h.precipProbability < 40);
    rainStopMessage = dryHour
      ? `ฝนจะหยุดประมาณ ${dryHour.hourLabel}`
      : "มีโอกาสฝนตกต่อเนื่อง";
  } else {
    const nextRain = hourly.slice(1).find((h) => h.precipProbability >= 50);
    rainStopMessage = nextRain
      ? `อาจมีฝนช่วง ${nextRain.hourLabel}`
      : "ไม่มีแนวโน้มฝนตกเร็ว ๆ นี้";
  }

  const daily = (data.daily.time as string[]).map((date, idx) => {
    const { dayLabel, dateLabel } = formatThaiDay(date, idx);
    return {
      date,
      dayLabel,
      dateLabel,
      weatherCode: data.daily.weather_code[idx],
      tempMax: Math.round(data.daily.temperature_2m_max[idx]),
      tempMin: Math.round(data.daily.temperature_2m_min[idx]),
      precipProbability: data.daily.precipitation_probability_max[idx] ?? 0,
      uvIndexMax: Math.round(data.daily.uv_index_max[idx] ?? 0),
      windSpeedMax: Math.round(data.daily.wind_speed_10m_max[idx] ?? 0),
      sunrise: formatTimeHHMM(data.daily.sunrise[idx]),
      sunset: formatTimeHHMM(data.daily.sunset[idx]),
    };
  });

  return {
    location,
    current: {
      temperature: Math.round(data.current.temperature_2m),
      apparentTemperature: Math.round(data.current.apparent_temperature),
      humidity: Math.round(data.current.relative_humidity_2m),
      weatherCode: data.current.weather_code,
      isDay: data.current.is_day === 1,
      windSpeed: Math.round(data.current.wind_speed_10m),
      windDirection: data.current.wind_direction_10m ?? 0,
      precipitation: data.current.precipitation ?? 0,
      uvIndex: currentUv,
      time: currentTime,
    },
    hourly,
    daily,
    rainStopMessage,
  };
}

// ค้นหาจังหวัด/อำเภอ/สถานที่ ผ่าน Open-Meteo Geocoding API (ฟรี)
export async function searchLocations(query: string): Promise<LocationInfo[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];
  const params = new URLSearchParams({
    name: trimmed,
    count: "6",
    language: "th",
    format: "json",
  });
  const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params.toString()}`);
  if (!res.ok) return [];
  const data = await res.json();
  if (!Array.isArray(data.results)) return [];
  return data.results.map(
    (item: {
      name: string;
      admin1?: string;
      country?: string;
      latitude: number;
      longitude: number;
    }) => ({
      name: item.name,
      admin1: item.admin1,
      country: item.country,
      latitude: item.latitude,
      longitude: item.longitude,
    })
  );
}

// ดึงชื่อสถานที่จากพิกัด GPS ผ่าน Nominatim (OpenStreetMap ฟรี)
export async function reverseGeocode(lat: number, lon: number): Promise<LocationInfo> {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=th`;
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      const addr = data.address || {};
      const name =
        addr.suburb || addr.district || addr.town || addr.city || addr.village || "ตำแหน่งปัจจุบัน";
      const admin1 = addr.province || addr.state || "";
      return { name, admin1, country: addr.country, latitude: lat, longitude: lon };
    }
  } catch {
    // ถ้าดึงชื่อไม่สำเร็จ ใช้พิกัดเป็นชื่อแทน
  }
  return {
    name: "ตำแหน่งปัจจุบัน",
    admin1: `${lat.toFixed(2)}, ${lon.toFixed(2)}`,
    latitude: lat,
    longitude: lon,
  };
}

// ดึงเฟรมเรดาร์ฝนจริงจาก RainViewer API (ฟรี)
export async function fetchRadarFrames(): Promise<{ host: string; frames: RadarFrame[] }> {
  const res = await fetch("https://api.rainviewer.com/public/weather-maps.json", {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("ไม่สามารถโหลดข้อมูลเรดาร์ฝนได้");
  }
  const data = await res.json();
  const past: RadarFrame[] = data.radar?.past ?? [];
  const nowcast: RadarFrame[] = data.radar?.nowcast ?? [];
  return {
    host: data.host || "https://tilecache.rainviewer.com",
    frames: [...past, ...nowcast].slice(-12),
  };
}
