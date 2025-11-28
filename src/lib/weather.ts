export type WeatherReport = {
  location: string;
  temperature: number;
  humidity: number;
  rainProbability: number;
  narrative: string;
};

const FALLBACK_REPORT: WeatherReport = {
  location: "Dhaka, BD",
  temperature: 31,
  humidity: 78,
  rainProbability: 40,
  narrative:
    "আবহাওয়া শান্ত থাকলেও আর্দ্রতা বেশি। ফসল ঢেকে রাখুন এবং স্টোরেজ খোলা রাখুন।",
};

type ForecastEntry = {
  pop?: number;
  main: {
    temp: number;
    humidity: number;
  };
};

type ForecastPayload = {
  list: ForecastEntry[];
  city: {
    name: string;
    country: string;
  };
};

export async function fetchWeather(city = "Dhaka"): Promise<WeatherReport> {
  const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
  if (!apiKey) {
    console.warn("Missing OPENWEATHER_API_KEY, using fallback weather data");
    return FALLBACK_REPORT;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`,
    );
    if (!response.ok) {
      throw new Error("Weather request failed");
    }
    const payload = (await response.json()) as ForecastPayload;
    const first = payload.list?.[0];
    if (!first) {
      return FALLBACK_REPORT;
    }
    const rainProbability = Math.round(
      (payload.list
        ?.slice(0, 8)
        ?.map((entry) => entry.pop ?? 0)
        ?.reduce((sum, value) => sum + value, 0) /
        8) *
        100,
    );

    return {
      location: `${payload.city.name}, ${payload.city.country}`,
      temperature: Math.round(first.main.temp),
      humidity: first.main.humidity,
      rainProbability,
      narrative:
        rainProbability > 70
          ? "আসন্ন বৃষ্টির ঝুঁকি খুব বেশি। ফসল দ্রুত উঠিয়ে ফেলুন অথবা ঢেকে রাখুন।"
          : "আবহাওয়া তুলনামূলক অনুকূলে রয়েছে। পর্যবেক্ষণ চালিয়ে যান।",
    };
  } catch (error) {
    console.error("Weather fetch failed:", error);
    return FALLBACK_REPORT;
  }
}

