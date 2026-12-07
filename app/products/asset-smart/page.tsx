"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  ArrowRight,
  MapPin,
  ShieldAlert,
  Radar,
  BatteryCharging,
  Activity,
  FileBarChart2,
  LayoutDashboard,
  Landmark,
  Building2,
  Briefcase,
  ShieldCheck,
  Award,
  Cloud,
  Radio,
  DatabaseBackup,
  Code2,
  CheckCircle2,
  Bell,
  Clock,
  Mail,
  Phone,
  Layers,
} from "lucide-react";
import { useDemoModal } from "@/context/DemoModalContext";
import { useEnterpriseModal } from "@/context/EnterpriseModalContext";

export default function AssetSmartProductPage() {
  const { openDemoModal } = useDemoModal();
  const { openEnterpriseModal } = useEnterpriseModal();
  const [activeConsoleTab, setActiveConsoleTab] = useState<"tracking" | "security" | "health">("tracking");

  const coreFeatures = [
    {
      icon: MapPin,
      badge: "01",
      title: "Live GPS-Based Asset Tracking",
      description:
        "Maintain continuous, real-time GPS visibility over your assets so you always know exact locations across distributed deployments.",
      highlights: ["Live GPS positioning", "Continuous asset visibility"],
      accent: "text-emerald-600 bg-emerald-50 border-emerald-200/80",
    },
    {
      icon: ShieldAlert,
      badge: "02",
      title: "Asset Movement & Unauthorized Movement Detection",
      description:
        "Track legitimate asset movement and receive instant alerts the moment unexpected or unauthorized movement is detected.",
      highlights: ["Active movement tracking", "Unauthorized movement alerts"],
      accent: "text-rose-600 bg-rose-50 border-rose-200/80",
    },
    {
      icon: Radar,
      badge: "03",
      title: "Geofence Management & Alerts",
      description:
        "Set up virtual boundaries around authorized locations and receive automated geofence alerts whenever assets move beyond approved zones.",
      highlights: ["Flexible geofence management", "Automated perimeter alerts"],
      accent: "text-blue-600 bg-blue-50 border-blue-200/80",
    },
    {
      icon: BatteryCharging,
      badge: "04",
      title: "Battery Status & Health Monitoring",
      description:
        "Monitor real-time battery status and long-term battery health across every deployed asset tracker to prevent unexpected downtime.",
      highlights: ["Live battery status", "Proactive health monitoring"],
      accent: "text-amber-600 bg-amber-50 border-amber-200/80",
    },
    {
      icon: Activity,
      badge: "05",
      title: "Vibration & Movement Detection",
      description:
        "Detect physical vibration and movement events immediately to surface handling activity, relocation, or potential tampering.",
      highlights: ["Vibration event sensing", "Instant motion detection"],
      accent: "text-sky-600 bg-sky-50 border-sky-200/80",
    },
    {
      icon: FileBarChart2,
      badge: "06",
      title: "Historical Tracking & Movement Reports",
      description:
        "Review complete historical tracking records and generate structured movement reports for operational verification and compliance audits.",
      highlights: ["Historical location trails", "Comprehensive movement reports"],
      accent: "text-indigo-600 bg-indigo-50 border-indigo-200/80",
    },
    {
      icon: LayoutDashboard,
      badge: "07",
      title: "Centralized Asset Dashboard & Analytics",
      description:
        "Oversee every tracked asset from a centralized dashboard combining live status, movement alerts, battery health, and operational analytics.",
      highlights: ["Single centralized dashboard", "Actionable asset analytics"],
      accent: "text-violet-600 bg-violet-50 border-violet-200/80",
    },
  ];

  const industryApplications = [
    {
      icon: Landmark,
      title: "Banks",
      desc: "Protect financed and collateralized assets with live GPS-based tracking, geofence alerts, unauthorized movement detection, and movement audit reports.",
    },
    {
      icon: Building2,
      title: "NBFCs",
      desc: "Maintain portfolio-wide asset visibility through a centralized dashboard with vibration detection, battery health monitoring, and historical tracking.",
    },
    {
      icon: Briefcase,
      title: "Financial & Enterprise Asset Operations",
      desc: "Scalable GPS-based asset oversight, geofence management, and centralized analytics for institutions managing distributed high-value assets.",
    },
  ];

  const trustPillars = [
    {
      icon: Activity,
      metric: "99.9%",
      title: "99.9% Service Uptime",
      desc: "High-availability platform architecture engineered for continuous, dependable asset monitoring.",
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
      desc: "Enterprise-grade cloud foundation built to scale smoothly across growing asset portfolios.",
    },
    {
      icon: Radio,
      metric: "Live Telemetry",
      title: "Real-Time GPS & IoT Monitoring",
      desc: "Real-time GPS and IoT connectivity providing timely location, vibration, and battery health updates.",
    },
    {
      icon: DatabaseBackup,
      metric: "Resilient",
      title: "Data Backup & Disaster Recovery",
      desc: "Automated data backups and disaster recovery safeguards to protect historical tracking records and reports.",
    },
    {
      icon: Code2,
      metric: "API Ready",
      title: "Enterprise API Integration",
      desc: "Enterprise API integration enabling seamless data sync with banking, NBFC, and internal enterprise systems.",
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
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-emerald-500/12 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-[360px] h-[360px] bg-primary/15 rounded-full blur-[120px] pointer-events-none" />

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
              <span className="text-emerald-400 font-semibold">Asset Smart™</span>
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
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold text-emerald-300 tracking-wide uppercase">
                  <Layers className="h-3.5 w-3.5" />
                  Asset Smart™ Platform
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/40 bg-gradient-to-r from-orange-500/15 via-white/10 to-emerald-500/15 px-3 py-1 text-[11px] font-bold text-white tracking-wide">
                  <span className="inline-flex flex-col w-3 h-2 rounded-[2px] overflow-hidden shrink-0 border border-white/20" aria-hidden="true">
                    <span className="h-1/3 bg-[#FF9933]" />
                    <span className="h-1/3 bg-white" />
                    <span className="h-1/3 bg-[#138808]" />
                  </span>
                  Made in India
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-[11px] font-semibold text-blue-300">
                  <Award className="h-3.5 w-3.5" />
                  ISO 27001 &amp; ISO 9001
                </span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
                  Asset Smart™
                </h1>
                <p className="text-base sm:text-lg text-emerald-300 font-semibold mt-2">
                  Live GPS-Based Asset Tracking, Movement Security &amp; Centralized Analytics
                </p>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Keep every high-value asset protected and accounted for. Asset Smart™ combines live GPS-based asset tracking, unauthorized movement and vibration detection, geofence alerts, battery health monitoring, historical movement reports, and a centralized analytics dashboard.
              </p>

              {/* Key Feature Bullets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {[
                  "Live GPS-based asset tracking",
                  "Unauthorized movement detection",
                  "Geofence management & alerts",
                  "Battery status & health monitoring",
                  "Vibration & movement detection",
                  "Centralized dashboard & analytics",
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
                  onClick={() => openDemoModal("Asset Smart™")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl text-sm font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 h-11 px-6 transition-all shadow-lg shadow-emerald-500/25 hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Request Live Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => openEnterpriseModal("Asset Smart™")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl text-sm font-bold border border-white/20 bg-white/5 hover:bg-white/10 text-white backdrop-blur-sm h-11 px-6 transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Enterprise Consultation</span>
                </button>

                <a
                  href="#asset-capabilities"
                  className="text-xs font-medium text-slate-400 hover:text-white transition-colors underline underline-offset-4 ml-1"
                >
                  Explore Capabilities ↓
                </a>
              </div>
            </div>

            {/* Right Column: Interactive Asset Smart Console Preview */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/15 bg-slate-900/90 backdrop-blur-xl shadow-2xl overflow-hidden">
                {/* Console Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/10 bg-slate-950/70">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-bold tracking-wide text-white">
                      Asset Smart™ Dashboard
                    </span>
                  </div>
                  <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10">
                    {[
                      { id: "tracking", label: "Live GPS" },
                      { id: "security", label: "Alerts & Vibration" },
                      { id: "health", label: "Battery & Reports" },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveConsoleTab(tab.id as "tracking" | "security" | "health")}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                          activeConsoleTab === tab.id
                            ? "bg-emerald-500 text-slate-950 shadow-sm"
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
                  {activeConsoleTab === "tracking" && (
                    <>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {[
                          { label: "Live GPS", status: "Active", dot: "bg-emerald-400", tone: "text-emerald-300" },
                          { label: "Geofence", status: "Protected", dot: "bg-blue-400", tone: "text-blue-300" },
                          { label: "Vibration", status: "Armed", dot: "bg-sky-400", tone: "text-sky-300" },
                          { label: "Battery", status: "Monitored", dot: "bg-amber-400", tone: "text-amber-300" },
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

                      <div className="rounded-xl border border-white/10 bg-[#0b1222] p-4 space-y-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-white flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                            Centralized Asset Oversight
                          </span>
                          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                            Real-Time GPS &amp; IoT
                          </span>
                        </div>

                        <div className="space-y-2">
                          {[
                            {
                              id: "Monitored Asset A",
                              status: "Inside Geofence",
                              detail: "Live GPS Active • Battery Health Good",
                              badge: "text-emerald-300 bg-emerald-500/15 border-emerald-500/30",
                            },
                            {
                              id: "Monitored Asset B",
                              status: "Movement Alert",
                              detail: "Unauthorized Movement & Vibration Flagged",
                              badge: "text-rose-300 bg-rose-500/15 border-rose-500/30",
                            },
                            {
                              id: "Monitored Asset C",
                              status: "History Synced",
                              detail: "Historical Tracking & Movement Report Ready",
                              badge: "text-sky-300 bg-sky-500/15 border-sky-500/30",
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

                  {activeConsoleTab === "security" && (
                    <div className="rounded-xl border border-white/10 bg-[#0b1222] p-4 space-y-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white flex items-center gap-1.5">
                          <ShieldAlert className="w-4 h-4 text-rose-400" />
                          Movement, Vibration &amp; Geofence Alerts
                        </span>
                        <span className="text-[10px] font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                          24/7 Protection
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 space-y-1.5">
                          <div className="flex items-center gap-2 text-rose-300 text-xs font-bold">
                            <ShieldAlert className="w-4 h-4" />
                            <span>Unauthorized Movement</span>
                          </div>
                          <p className="text-[11px] text-slate-300 leading-relaxed">
                            Instant detection and notification when an asset moves outside approved schedules or locations.
                          </p>
                        </div>
                        <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 space-y-1.5">
                          <div className="flex items-center gap-2 text-sky-300 text-xs font-bold">
                            <Activity className="w-4 h-4" />
                            <span>Vibration Detection</span>
                          </div>
                          <p className="text-[11px] text-slate-300 leading-relaxed">
                            Real-time vibration and movement sensing flags physical disturbance or relocation immediately.
                          </p>
                        </div>
                      </div>
                      <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3 flex items-center justify-between text-xs">
                        <span className="text-slate-300">Geofence Management &amp; Boundary Alerts</span>
                        <span className="text-emerald-400 font-semibold">Active</span>
                      </div>
                    </div>
                  )}

                  {activeConsoleTab === "health" && (
                    <div className="rounded-xl border border-white/10 bg-[#0b1222] p-4 space-y-3.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white flex items-center gap-1.5">
                          <BatteryCharging className="w-4 h-4 text-amber-400" />
                          Battery Health &amp; Historical Reports
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-300 bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 rounded-full">
                          <Clock className="w-2.5 h-2.5" />
                          Audit Ready
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        {[
                          {
                            icon: BatteryCharging,
                            title: "Battery Status & Health Monitoring",
                            desc: "Track real-time charge levels and overall battery health across deployed asset trackers.",
                          },
                          {
                            icon: FileBarChart2,
                            title: "Historical Tracking & Movement Reports",
                            desc: "Access complete historical movement logs and structured reports whenever needed.",
                          },
                          {
                            icon: LayoutDashboard,
                            title: "Centralized Asset Analytics",
                            desc: "Review asset status, alerts, and movement insights from a unified enterprise console.",
                          },
                        ].map((item, i) => {
                          const Icon = item.icon;
                          return (
                            <div
                              key={i}
                              className="flex items-start gap-3 rounded-lg bg-white/[0.03] border border-white/10 p-3"
                            >
                              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 text-emerald-300 flex items-center justify-center shrink-0">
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
                    <span className="text-emerald-300 font-medium">Enterprise API Integration</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 2: CORE ASSET SMART CAPABILITIES
          ═══════════════════════════════════════════════════════════════ */}
      <section id="asset-capabilities" className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12 sm:mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Layers className="w-3.5 h-3.5" />
              Platform Capabilities
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Complete Visibility &amp; Protection for Your Assets
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every core capability required to locate, protect, and analyze distributed assets from one centralized platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {coreFeatures.map((feature, idx) => {
              const Icon = feature.icon;
              const isLastFull = idx === coreFeatures.length - 1;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6 sm:p-7 hover:bg-white hover:border-emerald-400/60 hover:shadow-lg transition-all duration-300 flex flex-col justify-between ${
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
          SECTION 3: INDUSTRY APPLICATIONS (BANKS, NBFCS ETC.)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12 sm:mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Landmark className="w-3.5 h-3.5" />
              Industry Applications
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Trusted by Banks, NBFCs &amp; Asset-Intensive Organizations
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Designed to deliver reliable location tracking, unauthorized movement alerts, and centralized analytics for financial institutions and enterprise asset portfolios.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {industryApplications.map((industry, idx) => {
              const Icon = industry.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 hover:border-emerald-400/60 hover:shadow-md transition-all duration-300 flex flex-col gap-3.5"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200/80 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{industry.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{industry.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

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
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[340px] bg-emerald-500/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto rounded-3xl border border-white/15 bg-gradient-to-b from-white/10 via-white/5 to-white/5 p-8 sm:p-12 text-center backdrop-blur-2xl shadow-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300 mb-5">
              <Bell className="w-3.5 h-3.5" />
              Asset Smart™ Live Walkthrough
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Ready to Protect Your Assets with Asset Smart™?
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto mt-3 mb-8 leading-relaxed">
              Schedule a live demonstration to see GPS-based asset tracking, unauthorized movement and vibration alerts, geofencing, battery health monitoring, and centralized analytics.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openDemoModal("Asset Smart™")}
                className="inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 h-12 px-8 transition-all shadow-lg shadow-emerald-500/30 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Request Live Demo</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => openEnterpriseModal("Asset Smart™")}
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
