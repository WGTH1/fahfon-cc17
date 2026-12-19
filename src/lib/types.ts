// ชนิดข้อมูลหลักสำหรับแอปพยากรณ์อากาศ "ฟ้าฝน"

export interface LocationInfo {
  name: string;        // ชื่อสถานที่ เช่น พะโต๊ะ
  admin1?: string;     // จังหวัด/ภูมิภาค เช่น ชุมพร
  country?: string;    // ประเทศ
  latitude: number;    // ละติจูด
  longitude: number;   // ลองจิจูด
}

export interface CurrentWeather {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  weatherCode: number;
  isDay: boolean;
  windSpeed: number;
  windDirection: number;
  precipitation: number;
  uvIndex: number;
  time: string;
}

export interface HourlyItem {
  time: string;              // ISO string
  hourLabel: string;         // เช่น "ตอนนี้", "15:00"
  temperature: number;
  weatherCode: number;
  precipProbability: number; // % โอกาสฝนตก
  isDay: boolean;
}

export interface DailyItem {
  date: string;
  dayLabel: string;          // เช่น "วันนี้", "พรุ่งนี้", "จ."
  dateLabel: string;         // เช่น "19 ธ.ค."
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  precipProbability: number;
  uvIndexMax: number;
  windSpeedMax: number;
  sunrise: string;           // เช่น "06:37"
  sunset: string;            // เช่น "18:24"
}

export interface WeatherData {
  location: LocationInfo;
  current: CurrentWeather;
  hourly: HourlyItem[];
  daily: DailyItem[];
  rainStopMessage: string;   // ข้อความสรุปสั้น ๆ เช่น "ฝนจะหยุดประมาณ 17:00"
}

export interface RadarFrame {
  time: number;              // unix timestamp
  path: string;              // tile path จาก RainViewer
}
