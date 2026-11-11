"use client";

import Link from "next/link";
import Image from "next/image";
import { 
  ArrowLeft, 
  ChevronRight, 
  CheckCircle2, 
  ShieldCheck, 
  Award, 
  Zap, 
  Cpu, 
  ArrowRight,
  Sliders,
  Database,
  Smartphone,
  Shield,
  Activity,
  AlertTriangle,
  Clock,
  Video,
  Eye,
  Users,
  Search,
  Lock,
  Camera,
  Check,
  Building2,
  Truck,
  Phone,
  Mail
} from "lucide-react";
import { useDemoModal } from "@/context/DemoModalContext";
import { useEnterpriseModal } from "@/context/EnterpriseModalContext";

export default function SafeDrvProductPage() {
  const { openDemoModal } = useDemoModal();
  const { openEnterpriseModal } = useEnterpriseModal();

  // 4 Core Architectural Pillars (From Sensel SAFE-DRV Poster)
  const corePillars = [
    {
      icon: Camera,
      badge: "Pillar 01",
      title: "Biometric Identity Verification",
      desc: "The system automatically captures video and verifies the driver's identity using AI facial recognition, ensuring only the assigned, authorized operator is taking the breath test—completely eliminating proxy blowing.",
      accent: "text-sky-400 bg-sky-500/10 border-sky-400/30",
    },
    {
      icon: Smartphone,
      badge: "Pillar 02",
      title: "Self-Administered Smart Analyzer",
      desc: "Allows drivers to perform breath alcohol tests independently, anytime and anywhere. Compact, pocket-sized, and mobile-integrated for instant cloud sync without requiring physical depot checkpoints or on-site supervisors.",
      accent: "text-amber-400 bg-amber-500/10 border-amber-400/30",
    },
    {
      icon: ShieldCheck,
      badge: "Pillar 03",
      title: "Tamper-Resistant & Scam-Proof",
      desc: "Eliminates fraudulent testing through multi-tier safeguards: end-to-end encrypted communication, continuous AI liveness detection, optical LED blink tracking, and automated video evidence capture.",
      accent: "text-emerald-400 bg-emerald-500/10 border-emerald-400/30",
    },
    {
      icon: Sliders,
      badge: "Pillar 04",
      title: "Comprehensive Fleet Management Portal",
      desc: "Real-time monitoring and instant alerts for alcohol detection or missed schedules. Fleet managers schedule pre-trip tests, track multi-division compliance, and review video session evidence via a powerful web dashboard.",
      accent: "text-purple-400 bg-purple-500/10 border-purple-400/30",
    },
  ];

  // Hardware Anatomy Callouts (From User Presentation Slide 2)
  const hardwareAnatomy = [
    {
      part: "Air Inlet Nozzle",
      position: "Top Inhalation Port",
      desc: "Ergonomic, detachable sampling nozzle designed for direct, unobstructed breath alcohol sampling without ambient air dispersion.",
    },
    {
      part: "Power Diagnostic LED",
      position: "Top Surface Indicator",
      desc: "High-visibility red LED confirming active device connection and steady power draw via the smartphone's USB bus.",
    },
    {
      part: "Optical Encoder LED",
      position: "Front Enclosure Surface",
      desc: "High-precision blue optical tracking LED monitored continuously by the smartphone camera to verify active, authentic testing.",
    },
    {
      part: "USB-C Bus Connector",
      position: "Bottom Interface Port",
      desc: "Direct high-speed plug-and-play connection powering the analyzer directly from the driver's phone—no internal battery to charge or degrade.",
    },
    {
      part: "Calibrated Air Outlet",
      position: "Bottom Exhaust Vents",
      desc: "Precision vent channels maintaining consistent pneumatic resistance and exhalation pressure across every 4–6 second sample.",
    },
  ];

  // Mobile App Capabilities (From Slide 3)
  const appCapabilities = [
    {
      icon: Lock,
      title: "Secure Instant Access",
      desc: "Drivers log in securely in seconds using their registered mobile phone number with OTP authentication.",
    },
    {
      icon: Users,
      title: "Profile Registration & Baseline",
      desc: "Quick one-time onboarding capturing driver personal details, commercial license, and facial biometric baseline.",
    },
    {
      icon: Zap,
      title: "Plug-and-Play USB Synergy",
      desc: "Mobile app auto-detects when the SAFE-DRV analyzer is connected to the smartphone's USB-C port, launching the test prompt instantly.",
    },
    {
      icon: Camera,
      title: "Live Face Matching Verification",
      desc: "Front camera tracks the driver's facial landmarks during exhalation to ensure the assigned operator is taking the test.",
    },
    {
      icon: Eye,
      title: "Anti-Tamper Optical LED Blink Tracking",
      desc: "Computer vision algorithms sync with the hardware's flashing LEDs to verify the test is 100% genuine and active in real time.",
    },
    {
      icon: Video,
      title: "Automated Video Session Recording",
      desc: "Encrypts and uploads short video evidence of the testing session to the cloud portal for foolproof auditing.",
    },
  ];

  // Admin Portal Features (From Slides 4, 5, 6)
  const adminFeatures = [
    {
      icon: Building2,
      title: "Organisation & Multi-Division Set-Up",
      desc: "Register enterprise accounts with secure OTP validation. Segment drivers, vehicles, and devices across regional operating divisions.",
    },
    {
      icon: Shield,
      title: "Dual-Role Access Control",
      desc: "Global Admins maintain full corporate compliance oversight, while Division Admins manage local depot fleets, devices, and drivers.",
    },
    {
      icon: Activity,
      title: "Interactive Live KPI Dashboard",
      desc: "Displays real-time daily metrics: Total Registered Users, Active Divisions, Registered Devices, Total Tests Conducted, Pass/Warning/Fail stats.",
    },
    {
      icon: Video,
      title: "Photo & Video Session Auditing",
      desc: "Stream and review recorded driver test videos with one-click access to onboarding biometric profiles to cross-check facial details.",
    },
    {
      icon: Search,
      title: "Advanced Test Record Search",
      desc: "Filter historical test logs by specific date ranges, pass/fail results, operating division, driver name, phone number, or device serial number.",
    },
    {
      icon: Clock,
      title: "Smart Compliance Schedules & Window Alerts",
      desc: "Send instant mandatory testing prompts within pre-trip windows (e.g. 15 mins before vehicle start) or automate recurring daily schedules.",
    },
  ];

  // Technical Specifications
  const specs = [
    {
      category: "Sensor & Breath Analysis",
      items: [
        { label: "Sensor Technology", value: "Advanced electro-chemical fuel cell sensor with high ethanol selectivity" },
        { label: "Sampling Duration", value: "4 to 6 seconds continuous steady breath exhalation" },
        { label: "Flow Rate Detection", value: "Pneumatic pressure sensor confirming genuine pulmonary lung air" },
        { label: "Status Indicators", value: "Dual LED (Red Power LED + Blue Optical Encoder LED)" },
        { label: "Testing Mode", value: "Direct breath test via ergonomic hygienic air nozzle" },
      ]
    },
    {
      category: "Mobile Connectivity & Hardware",
      items: [
        { label: "Interface & Connector", value: "USB Type-C (Reversible plug-and-play)" },
        { label: "Power Supply", value: "Bus-powered via connected smartphone (zero internal battery degradation)" },
        { label: "Dimensions", value: "Ultra-compact pocket form factor (~85 × 40 × 22 mm)" },
        { label: "Enclosure Material", value: "Industrial high-impact ABS / Polycarbonate dual-tone casing" },
        { label: "Weight", value: "< 65 grams (ultra-lightweight, easily portable)" },
      ]
    },
    {
      category: "Biometric AI & Anti-Tamper Security",
      items: [
        { label: "Facial Recognition", value: "AI facial landmark matching against registered driver profile" },
        { label: "Anti-Spoof Verification", value: "Optical LED blink tracking + live camera stream analysis" },
        { label: "Video Evidence Capture", value: "Automated tamper-proof video recording during each test" },
        { label: "Data Encryption", value: "End-to-end AES-256 encrypted communication (Device → App → Cloud)" },
        { label: "Offline Buffering", value: "Local encrypted cache syncing immediately upon mobile network availability" },
      ]
    },
    {
      category: "Enterprise Cloud & Administrative Portal",
      items: [
        { label: "Role-Based Access", value: "Global Administrator and Division / Depot Administrator tiers" },
        { label: "Reporting & Auditing", value: "Video playback, pass/fail time stamps, and exportable compliance logs" },
        { label: "Alert Dispatch", value: "Instant SMS, email, and portal alarms for alcohol detection or missed tests" },
        { label: "Scheduling Engine", value: "Pre-trip, post-trip, and recurring shift-based test scheduling" },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-primary/20 selection:text-primary">

      {/* ═══════════════════════════════════════════════════════════════
          HERO SECTION (DARK ENTERPRISE TECH - COMPACT FULL-SCREEN FIT)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#070b14] text-white min-h-[100dvh] lg:h-screen lg:min-h-[640px] flex items-center justify-center pt-24 pb-8 sm:pt-26 sm:pb-10 lg:pt-20 lg:pb-6 border-b border-slate-800">
        
        {/* Glowing background mesh */}
        <div 
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-primary/15 rounded-full blur-[130px] pointer-events-none -z-10" />
        <div className="absolute bottom-0 right-10 w-[350px] h-[350px] bg-amber-500/10 rounded-full blur-[110px] pointer-events-none -z-10" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">

          {/* Integrated Breadcrumbs Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 pb-1.5 mb-2.5 sm:mb-3 border-b border-slate-800/80">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="h-3 w-3 text-slate-600" />
              <Link href="/products" className="hover:text-white transition-colors">Products</Link>
              <ChevronRight className="h-3 w-3 text-slate-600" />
              <span className="text-primary font-semibold">SAFE-DRV</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Zero Intoxication Tolerance
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            
            {/* Left: Product Information & CTAs */}
            <div className="lg:col-span-7 space-y-3 sm:space-y-3.5 lg:space-y-4 max-w-3xl">
              
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold text-amber-300 tracking-wide uppercase">
                  <ShieldCheck className="h-3 w-3" />
                  Driver-Safety™ Biometric
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-sky-300">
                  <Camera className="h-3 w-3" />
                  AI Face Verification
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-emerald-300">
                  <Zap className="h-3 w-3" />
                  USB-C Plug &amp; Play
                </span>
              </div>

              {/* Title & Headline */}
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                  SAFE-DRV <span className="text-amber-400 font-medium text-lg sm:text-xl lg:text-2xl block sm:inline sm:ml-2">(Smart Breath Analyzer)</span>
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1.5 leading-normal">
                  Smart Alcohol Breath Analyzer for Safer Fleet Operations • Eliminate Drunken Driving
                </p>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl font-normal">
                Sensel&apos;s <strong>SAFE-DRV</strong> is a breakthrough driver safety ecosystem combining an ultra-compact USB-C breathalyzer with <strong>AI biometric face verification</strong> and an enterprise cloud dashboard. Drivers self-administer breath tests in seconds inside the cabin while smartphone computer vision verifies identity, detects optical LED blinks, and streams encrypted video proof to fleet managers in real time.
              </p>

              {/* Highlights Chips */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1 max-w-3xl">
                <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 text-xs text-slate-200">
                  <Camera className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                  <span className="truncate">AI Face Matching</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 text-xs text-slate-200">
                  <Zap className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                  <span className="truncate">USB-C Bus Powered</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 text-xs text-slate-200">
                  <Eye className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span className="truncate">Anti-Tamper Blink Sync</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 text-xs text-slate-200">
                  <Video className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                  <span className="truncate">Session Video Proof</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 text-xs text-slate-200">
                  <Activity className="h-3.5 w-3.5 text-red-400 shrink-0" />
                  <span className="truncate">Real-Time Violation Alerts</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1 text-xs text-slate-200">
                  <Building2 className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                  <span className="truncate">Multi-Division Portal</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1.5 sm:pt-2">
                <button
                  type="button"
                  onClick={() => openDemoModal("SAFE-DRV Smart Breath Analyzer")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 h-10 sm:h-11 px-5 sm:px-6 transition-all shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Request Live Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => openEnterpriseModal()}
                  className="inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold border border-white/20 bg-white/5 hover:bg-white/10 text-white backdrop-blur-sm h-10 sm:h-11 px-5 sm:px-6 transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Enterprise Consultation</span>
                </button>

                <a
                  href="#technical-specifications"
                  className="text-xs text-slate-400 hover:text-white transition-colors underline underline-offset-4 ml-1"
                >
                  Technical Specifications ↓
                </a>
              </div>

            </div>

            {/* Right: Interactive Device Visual & In-Cab Proof */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[420px] rounded-2xl bg-white/5 border border-white/10 p-3 sm:p-4 backdrop-blur-xl shadow-2xl relative group">
                
                {/* Visual Header */}
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10 text-[10px] font-mono text-slate-400">
                  <span className="text-amber-400 font-bold uppercase">MODEL: SAFE-DRV</span>
                  <span className="flex items-center gap-1 text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    AI Liveness Active
                  </span>
                </div>

                {/* Device 3D Render Image */}
                <div className="relative bg-gradient-to-b from-slate-900/90 via-[#0a1120] to-[#070b14] border border-white/10 rounded-xl p-3 shadow-inner flex items-center justify-center min-h-[170px] sm:min-h-[190px] overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(245,158,11,0.18),transparent_70%)] pointer-events-none" />
                  <div className="relative w-full max-w-[170px] sm:max-w-[190px] aspect-[3/4]">
                    <Image
                      src="/products/safedrv/safe-drv-device.png"
                      alt="Sensel SAFE-DRV Smart Breathalyzer Hardware Unit"
                      fill
                      priority
                      className="object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 190px, 220px"
                    />
                  </div>

                  <div className="absolute bottom-2 right-2 bg-slate-900/90 text-white text-[10px] font-semibold px-2 py-0.5 rounded border border-white/10 backdrop-blur-md">
                    USB-C Direct Plug
                  </div>
                </div>

                {/* In-Cab Driver Verification Snapshot */}
                <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
                  <div className="bg-white/5 border border-white/5 rounded-xl p-2.5">
                    <span className="text-[10px] text-slate-400 block">Identity Check</span>
                    <p className="font-bold text-white text-xs mt-0.5">AI Facial Matching</p>
                    <span className="text-[10px] text-emerald-400 mt-0.5 block">100% Genuine Driver</span>
                  </div>
                  <div className="bg-white/5 border border-white/5 rounded-xl p-2.5">
                    <span className="text-[10px] text-slate-400 block">Anti-Cheat System</span>
                    <p className="font-bold text-white text-xs mt-0.5">Optical Blink Sync</p>
                    <span className="text-[10px] text-amber-400 mt-0.5 block">Zero Proxy Bypass</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 2: THE CRITICAL INDUSTRY CHALLENGE (NCRB CONTEXT)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-4xl mx-auto">
            <div className="rounded-3xl border border-red-200 bg-gradient-to-r from-red-500/10 via-amber-500/5 to-transparent p-6 sm:p-10 relative overflow-hidden shadow-sm">
              <div className="flex items-center gap-2 text-red-600 font-bold text-xs uppercase tracking-wider mb-2">
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                <span>The Heavy Cost of Drunk Driving in Commercial Fleets</span>
              </div>
              <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                Drunk driving contributes to 2.8% to 3% of total road accidents &amp; fatalities in India.
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-mono">
                — Source: National Crime Records Bureau (NCRB) &amp; Ministry of Road Transport &amp; Highways
              </p>
              
              <blockquote className="mt-5 p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs text-slate-700 text-xs sm:text-sm leading-relaxed italic">
                &ldquo;SAFE-DRV is a complete driver safety and compliance ecosystem designed to prevent unauthorized and intoxicated access to commercial fleets and heavy machinery. By seamlessly combining smart breathalyzer hardware with real-time biometric face verification and an enterprise web portal, it gives organizations absolute control and immediate visibility over their onsite safety.&rdquo;
              </blockquote>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 3: 4 CORE PILLARS OF SENSEL SAFE-DRV
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-slate-900 text-white border-b border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-14 sm:mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-400/30">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              Four-Tier Protection Architecture
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              How SAFE-DRV Protects Fleets &amp; Eliminates Fraud
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Engineered to replace vulnerable manual breath-checks with 100% automated, tamper-proof biometric verification.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {corePillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div 
                  key={idx}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 hover:bg-white/[0.08] hover:border-amber-400/40 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/5 border border-white/10">
                        {pillar.badge}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {pillar.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-white/10 flex items-center text-xs font-bold text-amber-400 group-hover:translate-x-1 transition-transform">
                    <span>Explore Protection Mechanism</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 4: HARDWARE ANATOMY & SMART DESIGN (Slide 2)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left: Device Callout Diagram */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-slate-200 bg-slate-50 p-6 flex items-center justify-center shadow-lg group">
                <Image
                  src="/products/safedrv/safe-drv-hardware-specs.png"
                  alt="Sensel SAFE-DRV Hardware Anatomy Callouts and Connector Specs"
                  fill
                  unoptimized
                  className="object-contain group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
              </div>
            </div>

            {/* Right: Technical Features Breakdown */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-primary">
                  <Cpu className="w-3.5 h-3.5" />
                  Hardware Engineering
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1.5">
                  Tamper-Proof, Self-Administrable Breath Analyzer
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  Engineered with an industrial-grade electro-chemical fuel cell sensor that responds strictly to ethyl alcohol molecules, ensuring zero false positives from food or mints.
                </p>
              </div>

              <div className="space-y-3">
                {hardwareAnatomy.map((hw, i) => (
                  <div key={i} className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-slate-300 transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-xs sm:text-sm font-bold text-slate-900">{hw.part}</p>
                        <span className="text-[10px] font-mono text-slate-500 bg-slate-200/70 px-1.5 py-0.5 rounded">
                          {hw.position}
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 leading-relaxed">{hw.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 5: DRIVER USER APP EXPERIENCE (Slide 3 & 8)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#090d16] text-white border-b border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-14 sm:mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-sky-500/15 text-sky-300 border border-sky-400/30">
              <Smartphone className="w-3.5 h-3.5 text-sky-400" />
              Intuitive Driver Experience
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              SAFE-DRV User App: Ensuring 100% Operator Accountability
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Drivers complete testing in under 30 seconds straight from the cabin—no paperwork, no queues, no delays.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* App UI Visual Showcase */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative aspect-[9/16] w-full max-w-[280px] sm:max-w-[320px] rounded-3xl overflow-hidden border border-white/15 bg-black shadow-2xl p-2">
                <Image
                  src="/products/safedrv/safe-drv-mobile-app.png"
                  alt="SAFE-DRV Driver Mobile App Registration and Login UI Demo"
                  fill
                  unoptimized
                  className="object-contain"
                  sizes="320px"
                />
              </div>
            </div>

            {/* App Features List */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {appCapabilities.map((cap, idx) => {
                const Icon = cap.icon;
                return (
                  <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 hover:border-sky-400/40 transition-colors space-y-2">
                    <div className="w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white">{cap.title}</h3>
                    <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed font-normal">{cap.desc}</p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 6: ADMIN PORTAL & TEST AUDITING (Slides 4, 5, 6)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-14 sm:mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
              <Database className="w-3.5 h-3.5 text-primary" />
              Centralized Enterprise Oversight
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Admin Portal: Test Auditing, Analytics &amp; Safety Alerts
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Full administrative visibility across national depots, operating divisions, and contractor fleets.
            </p>
          </div>

          {/* Admin Dashboard Preview Screenshot */}
          <div className="max-w-5xl mx-auto mb-14">
            <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-slate-300 bg-slate-950 shadow-2xl group">
              <Image
                src="/products/safedrv/safe-drv-admin-dashboard.png"
                alt="SAFE-DRV Enterprise Admin Portal and Test Auditing Dashboard"
                fill
                unoptimized
                className="object-contain"
                sizes="(max-width: 1200px) 100vw, 1100px"
              />
            </div>
          </div>

          {/* 6 Core Admin Features Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {adminFeatures.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-primary/40 hover:shadow-md transition-all space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{feat.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">{feat.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 7: INDUSTRY APPLICATIONS (Where SAFE-DRV is Essential)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#070b14] text-white border-b border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-14 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Mission-Critical Deployment</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Where SAFE-DRV is Deployed
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Essential compliance and accident prevention for safety-sensitive sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-amber-400/40 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <Truck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Hazardous Goods &amp; Tankers</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Mandatory pre-trip alcohol verification for petroleum, LPG, cryogenics, and chemical tanker operators before gate release.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-amber-400/40 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Buses &amp; Passenger Transit</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Safeguarding daily commuters, school children, and interstate passengers with automated driver sobriety checks at every shift change.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-amber-400/40 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Heavy Mining &amp; Quarries</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Prevent catastrophic dump truck and heavy earthmover accidents inside deep-pit mines and high-risk extraction sites.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-amber-400/40 transition-colors space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Corporate Logistics &amp; 3PL</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Enforce stringent SLA compliance and corporate duty-of-care across outsourced transporter fleets and long-haul freight corridors.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 8: TECHNICAL SPECIFICATIONS (Faithful & Rigorous)
          ═══════════════════════════════════════════════════════════════ */}
      <section id="technical-specifications" className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Datasheet &amp; Metrics</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Technical Specifications
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Engineered for accuracy, cryptographic security, and rigorous fleet compliance standards.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {specs.map((group, gIdx) => (
              <div key={gIdx} className="bg-slate-50 rounded-2xl border border-slate-200 p-6 shadow-xs">
                <h3 className="text-base font-bold text-slate-900 mb-4 pb-2 border-b border-slate-200 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  {group.category}
                </h3>
                <dl className="space-y-3 text-xs sm:text-sm">
                  {group.items.map((item, iIdx) => (
                    <div key={iIdx} className="flex flex-col sm:flex-row sm:justify-between py-1 border-b border-slate-200/60 last:border-0 gap-1 sm:gap-4">
                      <dt className="text-slate-500 font-medium sm:w-1/2">{item.label}</dt>
                      <dd className="text-slate-900 font-semibold sm:w-1/2 sm:text-right">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 9: FREQUENTLY ASKED QUESTIONS
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Clear Answers</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <h3 className="text-base font-bold text-slate-900 mb-2">
                How does SAFE-DRV prevent proxy testing or another person blowing on the driver&apos;s behalf?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                SAFE-DRV incorporates a dual-layer anti-fraud protocol: first, the smartphone camera records and uses AI facial matching to verify the driver&apos;s live face against their registered baseline profile throughout the exhalation. Second, the app tracks the analyzer&apos;s optical LED blink pattern in real time to verify that the authentic device is active and in the driver&apos;s mouth.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <h3 className="text-base font-bold text-slate-900 mb-2">
                Does the SAFE-DRV unit require periodic battery charging?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                No. SAFE-DRV is directly bus-powered through the phone&apos;s USB-C charging port. Because it draws minimal energy during the 4–6 second sample, there are no internal lithium batteries to charge, maintain, or replace, ensuring zero operational downtime.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <h3 className="text-base font-bold text-slate-900 mb-2">
                What happens if a driver fails the breath test or refuses to test?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                If alcohol is detected or if a mandatory test schedule is missed, the cloud platform instantly sends high-priority SMS, email, and portal alarms to designated fleet managers. In vehicles fitted with Sensel VTX 10 C telematics units, the system can also trigger an engine immobilizer to prevent ignition.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <h3 className="text-base font-bold text-slate-900 mb-2">
                Can SAFE-DRV operate in remote areas without internet coverage?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Yes. The SAFE-DRV user app securely performs offline biometric validation and caches test results with cryptographic timestamps. As soon as the smartphone re-enters cellular data or Wi-Fi range, all test records, logs, and video sessions sync automatically with the cloud dashboard.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 10: ENTERPRISE CALL TO ACTION BANNER
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#070b14] text-white relative overflow-hidden">
        
        {/* Glow backdrop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-amber-500/15 rounded-full blur-[140px] pointer-events-none -z-10" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto rounded-3xl border border-white/15 bg-gradient-to-b from-white/10 via-white/5 to-white/5 p-8 sm:p-12 text-center backdrop-blur-2xl shadow-2xl relative">
            
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-400 mb-5">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              100% Driver Sobriety Compliance
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Ready to Secure Your Fleet with SAFE-DRV?
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto mt-3 mb-8 leading-relaxed">
              Eliminate drunken driving, safeguard high-value cargo, and protect human lives. Schedule a live hands-on demonstration with Sensel&apos;s driver safety team today.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openDemoModal("SAFE-DRV Smart Breath Analyzer")}
                className="inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 h-12 px-8 transition-all shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Request Live Demo</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => openEnterpriseModal()}
                className="inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold border border-white/20 bg-white/5 hover:bg-white/10 text-white backdrop-blur-sm h-12 px-8 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Speak with a Safety Specialist</span>
              </button>
            </div>

            {/* Quick Contact Info */}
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
