"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { fetchWeather, WeatherReport } from "@/lib/weather";
import { AlertTriangle, CloudRain, Droplets, ThermometerSun } from "lucide-react";
import { useEffect, useState } from "react";

export const WeatherBuddy = () => {
  const { dictionary } = useLanguage();
  const [report, setReport] = useState<WeatherReport | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await fetchWeather();
      setReport(data);
      setLoading(false);
    };
    load();
  }, []);

  const rainAlert =
    report && report.rainProbability >= 70
      ? dictionary.weather.rainAlert(report.rainProbability)
      : dictionary.weather.defaultMessage;

  return (
    <section className="rounded-3xl border border-white/5 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0b1120] p-6 text-white shadow-2xl">
      <div className="flex items-center gap-3">
        <CloudRain className="h-6 w-6 text-amber-300" />
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
            {dictionary.dashboard.weatherModuleTitle}
          </p>
          <h2 className="text-2xl font-semibold">{report?.location ?? "..."}</h2>
        </div>
      </div>

      {loading ? (
        <p className="mt-6 animate-pulse text-slate-300">
          {dictionary.weather.defaultMessage}
        </p>
      ) : (
        report && (
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3">
              <ThermometerSun className="h-6 w-6 text-rose-300" />
              <div>
                <p className="text-sm uppercase tracking-wide text-slate-400">
                  {dictionary.weather.tempLabel}
                </p>
                <p className="text-2xl font-bold">{report.temperature}°C</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3">
              <Droplets className="h-6 w-6 text-cyan-300" />
              <div>
                <p className="text-sm uppercase tracking-wide text-slate-400">
                  {dictionary.weather.humidityLabel}
                </p>
                <p className="text-2xl font-bold">{report.humidity}%</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3">
              <CloudRain className="h-6 w-6 text-amber-300" />
              <div>
                <p className="text-sm uppercase tracking-wide text-slate-400">
                  {dictionary.weather.rainLabel}
                </p>
                <p className="text-2xl font-bold">
                  {report.rainProbability}%
                </p>
              </div>
            </div>
          </div>
        )
      )}

      <div className="mt-6 flex items-start gap-3 rounded-2xl bg-white/10 px-4 py-4 text-sm text-rose-50">
        <AlertTriangle className="mt-1 h-5 w-5 text-amber-400" />
        <p>{rainAlert}</p>
      </div>
    </section>
  );
};

