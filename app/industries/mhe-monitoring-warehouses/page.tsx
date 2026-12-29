"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  Cpu,
  Clock,
  Activity,
  AlertTriangle,
  Gauge,
  ShieldCheck,
  Warehouse,
  HardHat,
  Pickaxe,
  Snowflake,
  ShieldAlert,
  Package,
  Truck,
  Phone,
  Mail,
  Zap,
  BarChart3,
  Layers,
} from "lucide-react";
import { useDemoModal } from "@/context/DemoModalContext";

const otherIndustriesList = [
  { slug: "mhe-monitoring-warehouses", title: "MHE Monitoring for Warehouses", icon: Warehouse },
  { slug: "construction", title: "Construction & Infrastructure", icon: HardHat },
  { slug: "mining", title: "Mining & Quarrying", icon: Pickaxe },
  { slug: "cold-chain", title: "Cold Chain & Pharma", icon: Snowflake },
  { slug: "hazardous-cargo", title: "Hazardous & Chemicals", icon: ShieldAlert },
  { slug: "logistics", title: "Logistics & Rail Freight", icon: Package },
];

export default function MheMonitoringWarehousesPage() {
  const { openDemoModal } = useDemoModal();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const heroStats = [
    {
      value: "Work Hours",
      label: "Active Equipment Runtime",
      desc: "Accurate shift-wise productive working hour tracking",
    },
    {
      value: "Idle Hours",
      label: "Zero-Waste Visibility",
      desc: "Separate power-ON idle time from real MHE work",
    },
    {
      value: "Safety Alerts",
      label: "Unsafe Usage Detection",
      desc: "Instant sudden braking & harsh acceleration alerts",
    },
    {
      value: "VTX11d",
      label: "Wired Device Solution",
      desc: "Dedicated wired telematics for battery & diesel MHE",
    },
  ];

  const pointSolutionPillars = [
    {
      number: "01",
      icon: Clock,
      badge: "Productivity Telemetry",
      title: "Accurate Work Hours",
      accent: "text-blue-400 bg-blue-500/15 border-blue-400/30",
      description:
        "Capture exact active working hours across every shift for battery and diesel forklifts, reach trucks, and stackers—giving warehouse leaders transparent equipment utilization and maintenance visibility.",
      bullets: [
        "Shift-wise & daily active operating hour reports",
        "Equipment-by-equipment utilization benchmarking",
        "Data-backed preventive maintenance & rental billing",
      ],
    },
    {
      number: "02",
      icon: Gauge,
      badge: "Energy & Fuel Efficiency",
      title: "Precise Idle Hours",
      accent: "text-amber-400 bg-amber-500/15 border-amber-400/30",
      description:
        "Distinguish true productive operation from unproductive engine-ON or power-ON idling. Identify underutilized equipment, reduce unnecessary diesel burn, and protect electric forklift battery health.",
      bullets: [
        "Automatic separation of idle time vs. active work hours",
        "Highlight excessive idling across aisles & loading bays",
        "Optimize fleet sizing and traction battery charging cycles",
      ],
    },
    {
      number: "03",
      icon: AlertTriangle,
      badge: "Warehouse Floor Safety",
      title: "Unsafe Usage (Sudden Braking & Acceleration)",
      accent: "text-rose-400 bg-rose-500/15 border-rose-400/30",
      description:
        "Detect abrupt operator maneuvers in high-traffic warehouse aisles. Real-time monitoring flags sudden braking and harsh acceleration events to prevent rack collisions, load spills, and floor incidents.",
      bullets: [
        "Sudden braking event detection & exception logging",
        "Harsh acceleration monitoring across narrow aisles",
        "Actionable safety reports to coach warehouse operators",
      ],
    },
  ];

  const mheEquipmentList = [
    {
      icon: Zap,
      title: "Battery / Electric Forklifts",
      desc: "Monitor active work hours, idle power draw, and sudden braking/acceleration across indoor electric warehouse forklifts.",
    },
    {
      icon: Truck,
      title: "Diesel & LPG Counterbalance Forklifts",
      desc: "Track true working hours versus engine idling to cut fuel waste and enforce safe yard and loading-bay handling.",
    },
    {
      icon: Layers,
      title: "Reach Trucks & Pallet Stackers",
      desc: "Gain shift-level utilization and unsafe usage visibility for high-bay narrow-aisle racking equipment.",
    },
    {
      icon: BarChart3,
      title: "Multi-MHE Warehouse Fleets",
      desc: "Centralize reporting across mixed warehouse MHE assets—forklifts, tow tractors, and pallet movers—on one dashboard.",
    },
  ];

  const faqs = [
    {
      q: "What metrics does Sensel's MHE point solution report?",
      a: "Sensel's dedicated warehouse MHE point solution accurately reports three core operational and safety metrics: (1) Active Work Hours, (2) Idle Hours, and (3) Unsafe Usage events including sudden braking and harsh acceleration.",
    },
    {
      q: "Which wired device is recommended for warehouse MHE monitoring?",
      a: "Sensel recommends the VTX11d wired telematics unit as the dedicated wired device solution for warehouse MHE, offering continuous powered connectivity for battery, electric, diesel, and LPG forklifts and material handling fleets.",
    },
    {
      q: "Does the solution work on both battery and diesel forklifts?",
      a: "Yes. The VTX11d wired solution is designed to monitor both battery-powered electric forklifts and diesel/LPG forklifts, as well as reach trucks, pallet stackers, and other warehouse Material Handling Equipment (MHE).",
    },
    {
      q: "How does monitoring sudden braking and acceleration improve warehouse safety?",
      a: "By capturing sudden braking and harsh acceleration events in real time, warehouse supervisors can identify unsafe operating habits early, coach operators, and reduce the risk of pallet drops, rack damage, and aisle collisions.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#070b14] text-white selection:bg-primary/20 selection:text-primary">
      {/* ═══════════════════════════════════════════════════════════════
          HERO SECTION (DARK ENTERPRISE TECH - MATCHING INDUSTRY TEMPLATE)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden min-h-[100dvh] lg:min-h-[680px] flex items-center justify-center pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-24 lg:pb-12 border-b border-slate-800">
        {/* Subtle grid pattern & glowing mesh */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/15 rounded-full blur-[130px] pointer-events-none -z-10" />
        <div className="absolute bottom-0 right-10 w-[350px] h-[350px] bg-amber-500/10 rounded-full blur-[110px] pointer-events-none -z-10" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          {/* Integrated Breadcrumbs Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 pb-2.5 mb-5 border-b border-slate-800/80">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3 w-3 text-slate-600" />
              <Link href="/industries" className="hover:text-white transition-colors">
                Industries
              </Link>
              <ChevronRight className="h-3 w-3 text-slate-600" />
              <span className="text-primary font-semibold">MHE Monitoring for Warehouses</span>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/industries"
                className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white transition-colors bg-white/5 border border-white/10 rounded-md px-2.5 py-0.5"
              >
                <ArrowLeft className="h-3 w-3" />
                <span>All Industries</span>
              </Link>
            </div>
          </div>

          {/* Hero Content */}
          <div className="max-w-4xl space-y-4 sm:space-y-5">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-0.5 sm:py-1 text-xs font-bold text-primary tracking-wide uppercase">
                <Warehouse className="h-3.5 w-3.5" />
                Warehouse &amp; Intralogistics
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-0.5 sm:py-1 text-xs font-semibold text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Dedicated MHE Point Solution • VTX11d Wired
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-2xl sm:text-3xl lg:text-[2.6rem] font-extrabold tracking-tight text-white leading-[1.17]">
              IoT &amp; Telematics for{" "}
              <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
                MHE Monitoring for Warehouses
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm lg:text-[15px] text-slate-300 leading-relaxed font-normal max-w-3xl">
              Sensel offers a purpose-built point solution for warehouse Material Handling Equipment (MHE)—including battery and diesel forklifts, reach trucks, and pallet stackers. Powered by the{" "}
              <strong className="text-white">VTX11d wired device</strong>, it accurately reports{" "}
              <strong className="text-white">Work Hours</strong>,{" "}
              <strong className="text-white">Idle Hours</strong>, and{" "}
              <strong className="text-white">Unsafe Usage (sudden braking &amp; acceleration)</strong>{" "}
              to maximize warehouse productivity and floor safety.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-2">
              <button
                type="button"
                onClick={() => openDemoModal("MHE Monitoring for Warehouses (VTX11d)")}
                className="inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold bg-primary text-white hover:bg-primary/90 h-10 sm:h-11 px-5 sm:px-6 transition-all shadow-md shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Request Custom Demo</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <a
                href="#vtx11d-hardware"
                className="inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold border border-white/20 bg-white/5 hover:bg-white/10 text-white backdrop-blur-sm h-10 sm:h-11 px-4 sm:px-5 transition-all hover:-translate-y-0.5"
              >
                <span>Explore VTX11d Wired Device</span>
                <ArrowRight className="h-3.5 w-3.5 opacity-70" />
              </a>
            </div>

            {/* Key Proof-Point Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-4 sm:pt-5 max-w-4xl">
              {heroStats.map((st, i) => (
                <div
                  key={i}
                  className="p-3.5 sm:p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
                >
                  <p className="text-lg sm:text-xl font-black text-white">{st.value}</p>
                  <p className="text-[11px] sm:text-xs font-bold text-primary mt-0.5 sm:mt-1">
                    {st.label}
                  </p>
                  <p className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5 leading-snug">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          CHALLENGE & SOLUTION DEEP DIVE (WITH WAREHOUSE FORKLIFT PHOTO)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 bg-[#090d16] border-b border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Operational Forklift Photography */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-slate-950 aspect-[16/10] shadow-2xl group">
                <Image
                  src="/industries/mhe/warehouse-forklift-rack.jpg"
                  alt="Warehouse forklift lifting palletized cargo onto high-bay racks with MHE monitoring"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 520px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/35 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-black/75 backdrop-blur-md border border-white/15">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                    Warehouse MHE Intelligence
                  </p>
                  <p className="text-xs font-bold text-white mt-0.5">
                    Real-time visibility into Work Hours, Idle Hours &amp; Unsafe Forklift Usage
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Challenge vs. Point Solution */}
            <div className="lg:col-span-7 space-y-6">
              <div className="p-5 sm:p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-400">
                  <AlertTriangle className="h-4 w-4" />
                  The Warehouse MHE Challenge
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  Hidden Idle Time &amp; Unmonitored Aisle Safety Risks
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Busy distribution centers and warehouses operate fleets of battery and diesel forklifts alongside reach trucks and stackers across multiple shifts. Without automated MHE monitoring, supervisors rely on manual logbooks that hide prolonged idling, distort real equipment utilization, and miss unsafe operating behaviours such as sudden braking and rapid acceleration inside narrow aisles.
                </p>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-2.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
                  <ShieldCheck className="h-4 w-4" />
                  Sensel&apos;s Dedicated MHE Point Solution
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  Focused Reporting Powered by VTX11d Wired Telematics
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Sensel delivers a sharp, dependable point solution engineered specifically for warehouse Material Handling Equipment. Connected via the <strong className="text-white">VTX11d wired device</strong>, it automatically captures and reports exact <strong className="text-white">Work Hours</strong>, <strong className="text-white">Idle Hours</strong>, and <strong className="text-white">Unsafe Usage (sudden braking and acceleration)</strong>—giving operations managers immediate clarity without operational complexity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          3 CORE REPORTING PILLARS (WORK HOURS, IDLE HOURS, UNSAFE USAGE)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#070b14] border-b border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12 sm:mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/15 text-blue-300 border border-primary/30">
              <Activity className="h-3.5 w-3.5" />
              MHE Point Solution Capabilities
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Three Critical Metrics Reported with Precision
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Purpose-built for warehouse supervisors, fleet owners, and safety teams who need accurate, actionable MHE data every shift.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {pointSolutionPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.number}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7 hover:bg-white/[0.07] hover:border-primary/40 transition-all duration-300 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${pillar.accent}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono text-slate-400 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-md">
                        {pillar.badge}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                      {pillar.number}. {pillar.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-4 border-t border-white/10">
                    {pillar.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-slate-200"
                      >
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          WAREHOUSE MHE VISUAL SHOWCASE & EQUIPMENT COVERAGE
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#090d16] border-b border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Warehouse MHE in Action
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Built for Forklifts &amp; Warehouse Material Handling Fleets
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Monitor every piece of warehouse material handling equipment—from high-bay counterbalance forklifts to narrow-aisle reach trucks and pallet movers.
            </p>
          </div>

          {/* 2 Uploaded Warehouse Forklift & MHE Photos Side-by-Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto mb-10">
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-slate-950 shadow-xl group">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src="/industries/mhe/warehouse-forklift-rack.jpg"
                  alt="Counterbalance forklift placing pallet onto warehouse storage rack"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 580px"
                />
              </div>
              <div className="p-5 bg-white/[0.03] border-t border-white/10">
                <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  Counterbalance Forklifts &amp; High-Bay Racking
                </p>
                <h3 className="text-base font-bold text-white mt-1">
                  Accurate Work vs. Idle Hour Visibility Across Shifts
                </h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  Track every active pallet lift and aisle run separately from idle standby time to boost throughput across warehouse storage aisles.
                </p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/15 bg-slate-950 shadow-xl group">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src="/industries/mhe/warehouse-forklift-operations.jpg"
                  alt="Warehouse forklift transporting palletized goods alongside other material handling equipment"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 580px"
                />
              </div>
              <div className="p-5 bg-white/[0.03] border-t border-white/10">
                <p className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                  Forklifts, Reach Trucks &amp; Pallet Handling Fleets
                </p>
                <h3 className="text-base font-bold text-white mt-1">
                  Safer Operations with Sudden Braking &amp; Acceleration Alerts
                </h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  Identify harsh braking and sudden acceleration across mixed MHE operations to safeguard operators, loads, and racking infrastructure.
                </p>
              </div>
            </div>
          </div>

          {/* 4 MHE Equipment Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-6xl mx-auto">
            {mheEquipmentList.map((uc, idx) => {
              const Icon = uc.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/40 transition-colors flex flex-col gap-3"
                >
                  <div className="h-10 w-10 shrink-0 rounded-xl bg-primary/20 text-primary flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-white mb-1.5">
                      {uc.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed font-normal">
                      {uc.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          RECOMMENDED WIRED HARDWARE SPOTLIGHT: VTX11d
          ═══════════════════════════════════════════════════════════════ */}
      <section id="vtx11d-hardware" className="py-16 sm:py-24 bg-[#070b14] border-b border-slate-800 scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-white/15 bg-gradient-to-b from-white/10 via-white/5 to-white/5 p-6 sm:p-10 lg:p-12 shadow-2xl backdrop-blur-2xl relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left: VTX11d Device Visual */}
              <div className="lg:col-span-5 text-center">
                <div className="relative mx-auto max-w-[260px] sm:max-w-[300px] aspect-square rounded-2xl bg-white/95 p-6 shadow-inner flex items-center justify-center group">
                  <Image
                    src="/solution/VTX10c.png"
                    alt="Sensel VTX11d Wired Telematics Device for Warehouse MHE Monitoring"
                    width={220}
                    height={220}
                    className="object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900 text-white text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-md">
                    VTX11d
                  </span>
                  <span className="absolute bottom-3 right-3 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                    Wired Solution
                  </span>
                </div>
              </div>

              {/* Right: VTX11d Hardware Information & Highlights */}
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                    Wired Device Solution for Warehouse MHE
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    Sensel VTX11d Wired Telematics Unit
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                    Dedicated wired hardware solution engineered for warehouse forklifts and Material Handling Equipment—delivering continuous, accurate reporting of Work Hours, Idle Hours, and Unsafe Usage (sudden braking &amp; harsh acceleration).
                  </p>
                </div>

                {/* Specs / Capabilities Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-1">
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Device Model &amp; Type
                    </p>
                    <p className="text-xs font-semibold text-white mt-0.5">
                      VTX11d — Dedicated Wired MHE Device
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Runtime Intelligence
                    </p>
                    <p className="text-xs font-semibold text-white mt-0.5">
                      Accurate Work Hours &amp; Idle Hours Logging
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Unsafe Usage Detection
                    </p>
                    <p className="text-xs font-semibold text-white mt-0.5">
                      Sudden Braking &amp; Harsh Acceleration Alerts
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Equipment Compatibility
                    </p>
                    <p className="text-xs font-semibold text-white mt-0.5">
                      Battery &amp; Diesel Forklifts, Reach Trucks &amp; MHE
                    </p>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => openDemoModal("VTX11d MHE Monitoring Solution")}
                    className="inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold bg-primary text-white hover:bg-primary/90 h-10 px-5 transition-all shadow-md shadow-primary/20 cursor-pointer"
                  >
                    <span>Request VTX11d Demo</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <Link
                    href="/contact-us"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl text-xs sm:text-sm font-bold border border-white/20 bg-white/5 hover:bg-white/10 text-white h-10 px-4 transition-colors"
                  >
                    <span>Talk to our Experts</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          INDUSTRY FAQ ACCORDION
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 bg-[#090d16] border-b border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center space-y-3 mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Technical FAQ
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Frequently Asked Questions: MHE Monitoring for Warehouses
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between p-5 text-left text-xs sm:text-sm font-bold text-white hover:text-primary transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          EXPLORE OTHER INDUSTRIES
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 bg-[#070b14] border-b border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-2 mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400">
              Explore Across Sectors
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Other Industries Transformed by Sensel
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {otherIndustriesList.map((item) => {
              const Icon = item.icon;
              const isCurrent = item.slug === "mhe-monitoring-warehouses";
              return (
                <Link
                  key={item.slug}
                  href={`/industries/${item.slug}`}
                  className={`p-4 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-2 group ${
                    isCurrent
                      ? "border-primary bg-primary/10 pointer-events-none"
                      : "border-white/10 bg-white/5 hover:bg-white/10 hover:border-primary/40"
                  }`}
                >
                  <div className="h-8 w-8 rounded-lg bg-primary/20 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="h-4 w-4" />
                  </div>
                  <p className="text-[11px] sm:text-xs font-bold text-white group-hover:text-primary transition-colors leading-tight">
                    {item.title}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          ENTERPRISE CTA BANNER
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#070b14] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-primary/20 rounded-full blur-[140px] pointer-events-none -z-10" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto rounded-3xl border border-white/15 bg-gradient-to-b from-white/10 via-white/5 to-white/5 p-8 sm:p-12 text-center backdrop-blur-2xl shadow-2xl relative">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-400 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Tailored Engineering &amp; Field Trials
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Ready to Monitor Your Warehouse MHE Fleet with VTX11d?
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto mt-3 mb-8 leading-relaxed">
              Consult with Sensel&apos;s IoT solutions team to deploy VTX11d across your forklifts and warehouse MHE fleet for accurate work hours, idle hours, and unsafe usage reporting.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openDemoModal("MHE Monitoring for Warehouses (VTX11d)")}
                className="inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold bg-primary text-white hover:bg-primary/90 h-12 px-8 transition-all shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Request Custom Demo</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold border border-white/20 bg-white/5 hover:bg-white/10 text-white backdrop-blur-sm h-12 px-8 transition-all hover:-translate-y-0.5"
              >
                <span>Talk to our Experts</span>
              </Link>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
              <a
                href="mailto:info@sensel.in"
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-primary" />
                <span>info@sensel.in</span>
              </a>
              <a
                href="tel:+917676100900"
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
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
