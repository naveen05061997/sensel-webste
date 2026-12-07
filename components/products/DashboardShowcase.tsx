"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, Route, Table2, FileSpreadsheet, Monitor } from "lucide-react";

interface DashboardSlide {
  id: string;
  label: string;
  shortLabel: string;
  title: string;
  description: string;
  src: string;
  width: number;
  height: number;
  icon: typeof MapPin;
  highlights: string[];
}

const DASHBOARD_SLIDES: DashboardSlide[] = [
  {
    id: "live-status",
    label: "Live Status & Battery",
    shortLabel: "Live Status",
    title: "Live Tracking Status, Halt Duration & Battery Telemetry",
    description:
      "Real-time operational overview displaying moving and halted statuses, live speed, station/street-level location, halt duration, battery charge percentage, and one-click access to playback and reports.",
    src: "/products/dashboards/live-tracking-status.png",
    width: 1024,
    height: 293,
    icon: Table2,
    highlights: ["Moving & Halted Status", "Battery % Health Bar", "One-Click Reports"],
  },
  {
    id: "live-map",
    label: "Live GPS Map View",
    shortLabel: "Live Map",
    title: "Real-Time GPS Location & Interactive Map Pin",
    description:
      "Pinpoint active fleet vehicles and assets directly on high-detail Indian maps with instant popups showing live status, current speed, timestamp, unit ID, and precise location address.",
    src: "/products/dashboards/live-map-view.png",
    width: 1024,
    height: 456,
    icon: MapPin,
    highlights: ["MapmyIndia Precision", "Live Speed & Timestamp", "Exact Address Lookup"],
  },
  {
    id: "route-playback",
    label: "Route Playback & Alerts",
    shortLabel: "Route Playback",
    title: "Historical Route Playback with Halt, Idling & Overspeed Markers",
    description:
      "Visualize complete journey paths with total distance covered and a clear map legend highlighting start points, travel direction, halt locations, idling spots, and overspeed events.",
    src: "/products/dashboards/route-playback-map.png",
    width: 1024,
    height: 464,
    icon: Route,
    highlights: ["Total Distance Summary", "Halt & Idling Markers", "Overspeed Indicators"],
  },
  {
    id: "route-report",
    label: "Detailed Route Report",
    shortLabel: "Route Report",
    title: "Detailed Route, Distance & Average Speed Operational Report",
    description:
      "Audit-ready tabular operational reports logging date, time, exact location checkpoints, segment distance, cumulative total distance, and average speed—with built-in Print and Export controls.",
    src: "/products/dashboards/detailed-route-report.png",
    width: 1024,
    height: 460,
    icon: FileSpreadsheet,
    highlights: ["Timestamped Checkpoints", "Cumulative Distance & Speed", "Print & Export Ready"],
  },
];

interface DashboardShowcaseProps {
  badge?: string;
  heading?: string;
  subheading?: string;
  initialSlideId?: "live-status" | "live-map" | "route-playback" | "route-report";
  surface?: "white" | "slate";
}

export default function DashboardShowcase({
  badge = "Actual Product Interface",
  heading = "See the Live Dashboard in Action",
  subheading = "Explore actual screenshots from Sensel's live telematics portal—showing real operational tracking tables, map views, route playback, and downloadable route reports.",
  initialSlideId = "live-map",
  surface = "white",
}: DashboardShowcaseProps) {
  const initialIndex = Math.max(
    0,
    DASHBOARD_SLIDES.findIndex((s) => s.id === initialSlideId)
  );
  const [activeIdx, setActiveIdx] = useState(initialIndex);
  const activeSlide = DASHBOARD_SLIDES[activeIdx];
  const ActiveIcon = activeSlide.icon;

  return (
    <section
      className={`py-16 sm:py-20 border-b border-slate-200 ${
        surface === "slate" ? "bg-slate-50" : "bg-white"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10 sm:mb-12">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
              <Monitor className="w-3.5 h-3.5" />
              {badge}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-900 text-white border border-slate-700">
              <span
                className="inline-flex flex-col w-3.5 h-2.5 rounded-[2px] overflow-hidden shrink-0 border border-white/20"
                aria-hidden="true"
              >
                <span className="h-1/3 bg-[#FF9933]" />
                <span className="h-1/3 bg-white" />
                <span className="h-1/3 bg-[#138808]" />
              </span>
              Made in India
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {subheading}
          </p>
        </div>

        {/* Interactive Tab Selector */}
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            {DASHBOARD_SLIDES.map((slide, idx) => {
              const Icon = slide.icon;
              const isActive = idx === activeIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                    isActive
                      ? "bg-slate-900 text-white border-slate-900 shadow-md"
                      : "bg-white text-slate-700 border-slate-200 hover:border-primary/40 hover:text-primary"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-blue-400" : "text-slate-500"}`} />
                  <span>{slide.label}</span>
                </button>
              );
            })}
          </div>

          {/* Main Browser-Framed Screenshot Viewer */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden">
            {/* Clean Browser Chrome Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-900 text-white border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
                </div>
                <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5 ml-1">
                  <ActiveIcon className="w-3.5 h-3.5 text-blue-400" />
                  {activeSlide.title}
                </span>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 rounded-full">
                Actual Portal UI
              </span>
            </div>

            {/* Natural Aspect-Ratio Screenshot Surface (Zero Clipping) */}
            <div className="bg-slate-100/70 p-2 sm:p-4">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                <Image
                  src={activeSlide.src}
                  alt={activeSlide.title}
                  width={activeSlide.width}
                  height={activeSlide.height}
                  unoptimized
                  className="w-full h-auto block"
                />
              </div>
            </div>

            {/* Description & Highlights Footer */}
            <div className="px-5 py-4 sm:px-6 sm:py-5 bg-slate-50 border-t border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                {activeSlide.description}
              </p>
              <div className="flex flex-wrap gap-2 shrink-0">
                {activeSlide.highlights.map((item, hIdx) => (
                  <span
                    key={hIdx}
                    className="inline-flex items-center text-[11px] font-semibold text-slate-700 bg-white border border-slate-200 px-2.5 py-1 rounded-lg"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 4-Up Quick Preview Thumbnails */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-5">
            {DASHBOARD_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`group text-left rounded-xl border p-2 bg-white transition-all cursor-pointer ${
                    isActive
                      ? "border-primary ring-2 ring-primary/20 shadow-md"
                      : "border-slate-200 hover:border-slate-300 hover:shadow-sm"
                  }`}
                >
                  <div className="rounded-lg overflow-hidden border border-slate-200/80 bg-slate-50 aspect-[16/9] flex items-center justify-center mb-2">
                    <Image
                      src={slide.src}
                      alt={slide.shortLabel}
                      width={slide.width}
                      height={slide.height}
                      unoptimized
                      className="w-full h-full object-contain bg-white group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="px-1">
                    <p
                      className={`text-xs font-bold truncate ${
                        isActive ? "text-primary" : "text-slate-800"
                      }`}
                    >
                      {slide.shortLabel}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
