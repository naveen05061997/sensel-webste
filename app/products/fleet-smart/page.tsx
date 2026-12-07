"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ArrowRight,
  MapPin,
  Route,
  Radar,
  Gauge,
  AlertTriangle,
  ShieldCheck,
  FileBarChart2,
  Truck,
  HardHat,
  Pickaxe,
  Users,
  Navigation,
  Activity,
  Award,
  Cloud,
  Radio,
  DatabaseBackup,
  Code2,
  CheckCircle2,
  Bell,
  Clock,
  Play,
  Sliders,
  Mail,
  Phone,
  Layers,
} from "lucide-react";
import { useDemoModal } from "@/context/DemoModalContext";
import { useEnterpriseModal } from "@/context/EnterpriseModalContext";
import DashboardShowcase from "@/components/products/DashboardShowcase";

export default function FleetSmartProductPage() {
  const { openDemoModal } = useDemoModal();
  const { openEnterpriseModal } = useEnterpriseModal();
  const [activeConsoleTab, setActiveConsoleTab] = useState<"live" | "safety" | "trips">("live");

  const coreFeatures = [
    {
      icon: MapPin,
      badge: "01",
      title: "Live Vehicle Tracking",
      description:
        "Monitor every vehicle in real time with live location updates and instant operational status—moving, idling, or halted—across your fleet.",
      highlights: ["Real-time location visibility", "Live vehicle status indicators"],
      accent: "text-blue-600 bg-blue-50 border-blue-200/80",
    },
    {
      icon: Route,
      badge: "02",
      title: "Trip Management & Route Playback",
      description:
        "Manage active trips end to end with complete trip history logs and interactive route playback to review every journey accurately.",
      highlights: ["End-to-end trip management", "Trip history & route playback"],
      accent: "text-indigo-600 bg-indigo-50 border-indigo-200/80",
    },
    {
      icon: Radar,
      badge: "03",
      title: "Geofence Creation & Alerts",
      description:
        "Create custom virtual boundaries around depots, sites, and routes with automated entry and exit alerts for immediate operational awareness.",
      highlights: ["Custom geofence creation", "Instant entry & exit alerts"],
      accent: "text-emerald-600 bg-emerald-50 border-emerald-200/80",
    },
    {
      icon: Gauge,
      badge: "04",
      title: "Vehicle Utilization & Runtime Monitoring",
      description:
        "Track distance covered, vehicle speed, halt durations, idling time, and active engine runtime to maximize asset productivity.",
      highlights: ["Distance & speed tracking", "Halt, idling & runtime metrics"],
      accent: "text-sky-600 bg-sky-50 border-sky-200/80",
    },
    {
      icon: AlertTriangle,
      badge: "05",
      title: "Driver Behaviour & Overspeeding Alerts",
      description:
        "Track driving patterns across shifts and trigger immediate overspeeding alerts to encourage safer, more disciplined fleet operations.",
      highlights: ["Driver behaviour monitoring", "Real-time overspeeding alerts"],
      accent: "text-amber-600 bg-amber-50 border-amber-200/80",
    },
    {
      icon: ShieldCheck,
      badge: "06",
      title: "Interactive Safety Dashboard",
      description:
        "Access an interactive safety dashboard consolidating safety indicators, exception trends, and alert visibility in one unified view.",
      highlights: ["Interactive safety analytics", "Centralized fleet safety view"],
      accent: "text-rose-600 bg-rose-50 border-rose-200/80",
    },
    {
      icon: FileBarChart2,
      badge: "07",
      title: "Operational Reports & Configurable Alerts",
      description:
        "Generate structured operational reports and configure tailored alert rules so fleet teams focus on the exceptions that matter most.",
      highlights: ["Detailed operational reports", "Configurable alert thresholds"],
      accent: "text-violet-600 bg-violet-50 border-violet-200/80",
    },
  ];

  const industryApplications = [
    {
      icon: Truck,
      title: "Logistics",
      desc: "Real-time vehicle visibility, trip history, geofence entry/exit tracking, and operational reporting for fleet dispatches.",
    },
    {
      icon: Navigation,
      title: "Transportation",
      desc: "Live location monitoring, route playback, speed oversight, and configurable alerts across commercial transport fleets.",
    },
    {
      icon: HardHat,
      title: "Construction",
      desc: "Utilization, halt, idling, and runtime monitoring with site geofencing for construction fleets and support vehicles.",
    },
    {
      icon: Pickaxe,
      title: "Mining",
      desc: "Continuous operational visibility, zone entry/exit alerts, driver behaviour monitoring, and safety dashboards for mining fleets.",
    },
    {
      icon: Users,
      title: "Employee Transportation",
      desc: "Live trip tracking, route playback, overspeeding alerts, and interactive safety oversight for daily commuter fleets.",
    },
  ];

  const trustPillars = [
    {
      icon: Activity,
      metric: "99.9%",
      title: "99.9% Service Uptime",
      desc: "High-availability platform architecture designed for continuous, uninterrupted fleet operations.",
    },
    {
      icon: Award,
      metric: "ISO Certified",
      title: "ISO 27001 & ISO 9001 Certifications",
      desc: "Backed by internationally recognized standards for information security and quality management.",
    },
    {
      icon: Cloud,
      metric: "Cloud Ready",
      title: "Secure and Scalable Cloud Infrastructure",
      desc: "Enterprise-grade cloud foundation built to scale smoothly as your fleet and operational footprint grow.",
    },
    {
      icon: Radio,
      metric: "Live Telemetry",
      title: "Real-Time GPS & IoT Monitoring",
      desc: "Continuous real-time GPS and IoT data ingestion for accurate vehicle status and operational visibility.",
    },
    {
      icon: DatabaseBackup,
      metric: "Resilient",
      title: "Data Backup & Disaster Recovery",
      desc: "Automated data backups and disaster recovery safeguards to protect critical fleet records and history.",
    },
    {
      icon: Code2,
      metric: "API Ready",
      title: "Enterprise API Integration",
      desc: "Seamless enterprise API connectivity to integrate live fleet data and reports with your existing systems.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* ═══════════════════════════════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#070b14] text-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-32 lg:pb-24 border-b border-slate-800">
        {/* Background Grid & Ambient Glow */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-primary/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-[360px] h-[360px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumbs */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 pb-3 mb-8 border-b border-slate-800/80">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3 w-3 text-slate-600" />
              <Link href="/products" className="hover:text-white transition-colors">
                Products
              </Link>
              <ChevronRight className="h-3 w-3 text-slate-600" />
              <span className="text-primary font-semibold">Fleet Smart™</span>
            </div>

            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              99.9% Service Uptime
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/15 px-3 py-1 text-[11px] font-bold text-blue-300 tracking-wide uppercase">
                  <Layers className="h-3.5 w-3.5" />
                  Fleet Smart™ Platform
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/40 bg-gradient-to-r from-orange-500/15 via-white/10 to-emerald-500/15 px-3 py-1 text-[11px] font-bold text-white tracking-wide">
                  <span className="inline-flex flex-col w-3 h-2 rounded-[2px] overflow-hidden shrink-0 border border-white/20" aria-hidden="true">
                    <span className="h-1/3 bg-[#FF9933]" />
                    <span className="h-1/3 bg-white" />
                    <span className="h-1/3 bg-[#138808]" />
                  </span>
                  Made in India
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
                  <Award className="h-3.5 w-3.5" />
                  ISO 27001 &amp; ISO 9001
                </span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
                  Fleet Smart™
                </h1>
                <p className="text-base sm:text-lg text-blue-300 font-semibold mt-2">
                  Real-Time Vehicle Tracking, Utilization &amp; Interactive Safety Dashboard
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Gain complete visibility across every vehicle and journey. Fleet Smart™ unifies live GPS tracking, trip management, route playback, geofence alerts, utilization metrics, driver behaviour monitoring, and configurable operational reports in a secure cloud platform.
              </p>

              {/* Key Feature Bullets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {[
                  "Live vehicle location & status",
                  "Trip history & route playback",
                  "Geofence entry / exit alerts",
                  "Distance, speed, halt & idling",
                  "Driver behaviour & overspeeding",
                  "Interactive Safety Dashboard",
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-xs sm:text-sm text-slate-200 bg-white/[0.04] border border-white/10 rounded-xl px-3 py-2"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => openDemoModal("Fleet Smart™")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl text-sm font-bold bg-primary text-white hover:bg-primary/90 h-11 px-6 transition-all shadow-lg shadow-primary/25 hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Request Live Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => openEnterpriseModal("Fleet Smart™")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl text-sm font-bold border border-white/20 bg-white/5 hover:bg-white/10 text-white backdrop-blur-sm h-11 px-6 transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Enterprise Consultation</span>
                </button>

                <a
                  href="#fleet-capabilities"
                  className="text-xs font-medium text-slate-400 hover:text-white transition-colors underline underline-offset-4 ml-1"
                >
                  Explore Capabilities ↓
                </a>
              </div>
            </div>

            {/* Right Column: Interactive Fleet Smart Console Preview */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/15 bg-slate-900/90 backdrop-blur-xl shadow-2xl overflow-hidden">
                {/* Console Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/10 bg-slate-950/70">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-bold tracking-wide text-white">
                      Fleet Smart™ Console
                    </span>
                  </div>
                  <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
                    {[
                      { id: "live", label: "Live Tracking" },
                      { id: "safety", label: "Safety" },
                      { id: "trips", label: "Trips & Alerts" },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveConsoleTab(tab.id as "live" | "safety" | "trips")}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                          activeConsoleTab === tab.id
                            ? "bg-primary text-white shadow-sm"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Console Body */}
                <div className="p-4 sm:p-5 space-y-4">
                  {activeConsoleTab === "live" && (
                    <>
                      {/* Real-time Status Summary Row */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {[
                          { label: "Moving", status: "Active", dot: "bg-emerald-400", tone: "text-emerald-300" },
                          { label: "Idling", status: "Monitored", dot: "bg-amber-400", tone: "text-amber-300" },
                          { label: "Halted", status: "Logged", dot: "bg-sky-400", tone: "text-sky-300" },
                          { label: "Runtime", status: "Tracked", dot: "bg-blue-400", tone: "text-blue-300" },
                        ].map((s, i) => (
                          <div
                            key={i}
                            className="rounded-xl bg-white/[0.04] border border-white/10 p-3 space-y-1"
                          >
                            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                              <span className={`w-2 h-2 rounded-full ${s.dot}`} />
                              <span>{s.label}</span>
                            </div>
                            <p className={`text-xs font-bold ${s.tone}`}>{s.status}</p>
                          </div>
                        ))}
                      </div>

                      {/* Stylized Live Telemetry & Utilization Grid */}
                      <div className="rounded-xl border border-white/10 bg-[#0b1222] p-4 space-y-3 relative overflow-hidden">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-white flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-primary" />
                            Real-Time Location &amp; Vehicle Status
                          </span>
                          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                            GPS &amp; IoT Live
                          </span>
                        </div>

                        <div className="space-y-2">
                          {[
                            {
                              id: "Vehicle Unit A",
                              status: "Moving",
                              detail: "Live Location • Speed & Distance Active",
                              badge: "text-emerald-300 bg-emerald-500/15 border-emerald-500/30",
                            },
                            {
                              id: "Vehicle Unit B",
                              status: "Geofence Entry",
                              detail: "Site Boundary Alert • Runtime Logged",
                              badge: "text-sky-300 bg-sky-500/15 border-sky-500/30",
                            },
                            {
                              id: "Vehicle Unit C",
                              status: "Idling / Halt",
                              detail: "Utilization & Halt Duration Monitored",
                              badge: "text-amber-300 bg-amber-500/15 border-amber-500/30",
                            },
                          ].map((row, idx) => (
                            <div
                              key={idx}
                              className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white/[0.03] border border-white/10 px-3 py-2.5"
                            >
                              <div>
                                <p className="text-xs font-bold text-white">{row.id}</p>
                                <p className="text-[11px] text-slate-400">{row.detail}</p>
                              </div>
                              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${row.badge}`}>
                                {row.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {activeConsoleTab === "safety" && (
                    <div className="rounded-xl border border-white/10 bg-[#0b1222] p-4 space-y-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-emerald-400" />
                          Interactive Safety Dashboard
                        </span>
                        <span className="text-[10px] font-semibold text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded-full">
                          Alert Rules Active
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 space-y-1.5">
                          <div className="flex items-center gap-2 text-amber-300 text-xs font-bold">
                            <AlertTriangle className="w-4 h-4" />
                            <span>Overspeeding Alerts</span>
                          </div>
                          <p className="text-[11px] text-slate-300 leading-relaxed">
                            Immediate notifications triggered when vehicles exceed configured speed thresholds.
                          </p>
                        </div>
                        <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 space-y-1.5">
                          <div className="flex items-center gap-2 text-sky-300 text-xs font-bold">
                            <Activity className="w-4 h-4" />
                            <span>Driver Behaviour</span>
                          </div>
                          <p className="text-[11px] text-slate-300 leading-relaxed">
                            Continuous driver behaviour monitoring visualized inside the interactive safety dashboard.
                          </p>
                        </div>
                      </div>
                      <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3 flex items-center justify-between text-xs">
                        <span className="text-slate-300">Configurable Safety Alerts &amp; Reports</span>
                        <span className="text-emerald-400 font-semibold">Enabled</span>
                      </div>
                    </div>
                  )}

                  {activeConsoleTab === "trips" && (
                    <div className="rounded-xl border border-white/10 bg-[#0b1222] p-4 space-y-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white flex items-center gap-1.5">
                          <Route className="w-4 h-4 text-blue-400" />
                          Trip Management &amp; Route Playback
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-blue-300 bg-blue-500/15 border border-blue-500/30 px-2 py-0.5 rounded-full">
                          <Play className="w-2.5 h-2.5" />
                          Playback Ready
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        {[
                          {
                            icon: Clock,
                            title: "Trip History & Route Playback",
                            desc: "Replay completed routes with distance, speed, halt, and runtime logs.",
                          },
                          {
                            icon: Radar,
                            title: "Geofence Entry / Exit Alerts",
                            desc: "Automated alerts when vehicles enter or exit defined operational zones.",
                          },
                          {
                            icon: Sliders,
                            title: "Operational Reports & Configurable Alerts",
                            desc: "Export operational reports and configure custom fleet notifications.",
                          },
                        ].map((item, i) => {
                          const Icon = item.icon;
                          return (
                            <div
                              key={i}
                              className="flex items-start gap-3 rounded-lg bg-white/[0.03] border border-white/10 p-3"
                            >
                              <div className="w-8 h-8 rounded-lg bg-primary/15 text-blue-300 flex items-center justify-center shrink-0">
                                <Icon className="w-4 h-4" />
                              </div>
                              <div>
                                <p className="text-xs font-bold text-white">{item.title}</p>
                                <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Footer Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 text-[11px] text-slate-400">
                    <span>Secure &amp; Scalable Cloud Platform</span>
                    <span className="text-blue-300 font-medium">Enterprise API Integration</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 2: CORE FLEET SMART CAPABILITIES
          ═══════════════════════════════════════════════════════════════ */}
      <section id="fleet-capabilities" className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12 sm:mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
              <Layers className="w-3.5 h-3.5" />
              Platform Capabilities
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Everything You Need to Manage &amp; Safeguard Your Fleet
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              From live vehicle tracking and trip playback to geofencing, utilization analytics, and an interactive safety dashboard.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {coreFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              const isLastFull = idx === coreFeatures.length - 1;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6 sm:p-7 hover:bg-white hover:border-primary/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between ${
                    isLastFull ? "md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8" : ""
                  }`}
                >
                  <div className={isLastFull ? "space-y-3 lg:max-w-2xl" : "space-y-3.5"}>
                    <div className="flex items-center justify-between gap-3">
                      <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${feature.accent}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      {!isLastFull && (
                        <span className="text-[11px] font-mono font-semibold text-slate-400 bg-white border border-slate-200 px-2 py-0.5 rounded-md">
                          {feature.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                      {feature.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  <div
                    className={`flex flex-wrap gap-2 ${
                      isLastFull ? "mt-4 lg:mt-0 lg:shrink-0 lg:flex-col" : "mt-5 pt-4 border-t border-slate-200/80"
                    }`}
                  >
                    {feature.highlights.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 bg-white border border-slate-200 px-2.5 py-1 rounded-lg"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 3: INDUSTRY APPLICATIONS
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12 sm:mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200">
              <Truck className="w-3.5 h-3.5" />
              Industry Applications
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Built for Diverse Fleet Operations
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Fleet Smart™ adapts to operational requirements across high-utilization commercial and industrial sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 max-w-6xl mx-auto">
            {industryApplications.map((industry, idx) => {
              const Icon = industry.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white p-6 hover:border-primary/40 hover:shadow-md transition-all duration-300 flex flex-col gap-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{industry.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{industry.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          ACTUAL DASHBOARD SCREENSHOTS SHOWCASE
          ═══════════════════════════════════════════════════════════════ */}
      <DashboardShowcase
        badge="Actual Fleet Smart™ UI"
        heading="Actual Live Tracking & Route Playback Dashboards"
        subheading="Inspect real screenshots from Sensel's live portal—showing live vehicle status, interactive MapmyIndia tracking, route playback with halt, idling, and overspeed markers, and detailed route reports."
        initialSlideId="route-playback"
        surface="white"
      />

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 4: RELIABILITY, SECURITY & QUALITY YOU CAN TRUST
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#090d16] text-white border-b border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12 sm:mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              Enterprise Foundation
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Reliability, Security &amp; Quality You Can Trust
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Engineered for continuous availability, certified governance, resilient cloud infrastructure, and seamless enterprise integration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {trustPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 hover:bg-white/[0.07] hover:border-emerald-400/40 transition-all duration-300 space-y-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-11 h-11 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-md">
                      {pillar.metric}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 5: CALL TO ACTION BANNER
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#070b14] text-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[340px] bg-primary/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto rounded-3xl border border-white/15 bg-gradient-to-b from-white/10 via-white/5 to-white/5 p-8 sm:p-12 text-center backdrop-blur-2xl shadow-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-bold text-blue-300 mb-5">
              <Bell className="w-3.5 h-3.5" />
              Fleet Smart™ Live Walkthrough
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Ready to Experience Fleet Smart™?
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto mt-3 mb-8 leading-relaxed">
              Schedule a live demonstration to see real-time vehicle tracking, trip playback, geofencing, utilization analytics, and the interactive safety dashboard in action.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openDemoModal("Fleet Smart™")}
                className="inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold bg-primary text-white hover:bg-primary/90 h-12 px-8 transition-all shadow-lg shadow-primary/30 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Request Live Demo</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => openEnterpriseModal("Fleet Smart™")}
                className="inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold border border-white/20 bg-white/5 hover:bg-white/10 text-white backdrop-blur-sm h-12 px-8 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Speak with Our Team</span>
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
              <a href="mailto:info@sensel.in" className="flex items-center gap-1.5 hover:text-white transition-colors">
                <Mail className="h-3.5 w-3.5 text-primary" />
                <span>info@sensel.in</span>
              </a>
              <a href="tel:+917676100900" className="flex items-center gap-1.5 hover:text-white transition-colors">
                <Phone className="h-3.5 w-3.5 text-emerald-400" />
                <span>+91-7676100900</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
