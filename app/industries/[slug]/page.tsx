"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight, 
  ArrowLeft, 
  ChevronRight, 
  CheckCircle2, 
  ShieldCheck, 
  Cpu, 
  Sun, 
  Zap, 
  Thermometer, 
  Activity, 
  Database, 
  Award, 
  Radio, 
  FileText, 
  Sliders, 
  Sparkles, 
  Phone, 
  Mail, 
  ArrowUpRight, 
  Gauge, 
  Clock, 
  AlertTriangle, 
  Layers, 
  Download, 
  Building2, 
  HardHat, 
  Pickaxe, 
  Snowflake, 
  ShieldAlert, 
  Package, 
  Truck,
  ChevronDown,
  Fuel,
  Workflow,
  Compass,
  Check,
  TrendingDown,
  BarChart3,
  Timer,
  Smartphone,
  QrCode,
  Users,
  Wrench,
  CalendarCheck,
  Route,
  MapPin,
  AlertCircle,
  Share2,
  Shield,
  Eye,
  Bell,
  Warehouse
} from "lucide-react";
import { useDemoModal } from "@/context/DemoModalContext";
import MheMonitoringWarehousesView from "@/components/industries/MheMonitoringWarehousesView";

/* ─────────────────────────────────────────────────────────────
   Comprehensive Industry Data Dictionary
   ───────────────────────────────────────────────────────────── */
interface IndustryDetailData {
  slug: string;
  categoryLabel: string;
  title: string;
  badge: string;
  headline: string;
  description: string;
  challengeTitle: string;
  challengeText: string;
  solutionTitle: string;
  solutionText: string;
  image: string;
  stats: { value: string; label: string; desc: string }[];
  useCases: { title: string; desc: string; icon: React.ElementType }[];
  pairedHardware: {
    name: string;
    model: string;
    tagline: string;
    image: string;
    productHref: string;
    datasheetUrl: string;
    specs: { label: string; value: string }[];
  };
  faqs: { q: string; a: string }[];
}

const industriesDatabase: Record<string, IndustryDetailData> = {
  construction: {
    slug: "construction",
    categoryLabel: "Heavy Industry & Infrastructure",
    title: "Construction & Infrastructure",
    badge: "Fleets & Heavy Machinery",
    headline: "Complete fleet telematics, fuel intelligence, and automated engine work-hour monitoring.",
    description: "From earthmoving excavators and heavy cranes to concrete transit mixers and dump tippers, Sensel delivers an enterprise IoT ecosystem for infrastructure and construction. Unify wired vehicle telematics, high-accuracy digital fuel monitoring, and wire-free vibration engine sensing to eliminate fuel theft, eliminate rental billing disputes, and optimize equipment productivity.",
    challengeTitle: "The Construction Fleet & Equipment Challenge",
    challengeText: "Infrastructure projects operate across remote sites with distributed machinery, heavy contractors, and volatile fuel expenditure. Fleet managers struggle with unverified machine operating hours, chronic engine idling, rampant diesel siphoning from stationary and mobile tanks, and manual paperwork. Off-the-shelf trackers risk invalidating OEM warranties or failing under high-shock vibration and dust.",
    solutionTitle: "Sensel's 3-in-1 Construction IoT Solution Suite",
    solutionText: "Sensel integrates Wired Vehicle Telematics (VTX 10 C) for real-time fleet logistics, Digital Fuel Level Sensors with instant anti-siphoning alarms, and Wire-Free Work Hour Monitors (AST3Rc) with 3-axis vibration sensing. The unified Fleet Smart™ & Asset Smart™ cloud platform gives project managers complete command over machine health, fuel economy, and operational billing.",
    image: "/solution/work-hour-site-efficiency.png",
    stats: [
      { value: "99.5%", label: "Fuel Accuracy", desc: "Digital probe anti-siphoning alerts" },
      { value: "30%+", label: "Idle & TAT Reduction", desc: "Optimized cycle times & tipper queues" },
      { value: "IP67", label: "Dust & Submersible", desc: "Built for extreme construction environments" },
    ],
    useCases: [
      {
        title: "Excavators & Hydraulic Earthmovers",
        desc: "Measure true hydraulic working hours vs. idle engine run, monitor fuel burn rates per operating hour, and enforce scheduled lubrication intervals.",
        icon: Activity,
      },
      {
        title: "Bulldozers & Wheel Loaders",
        desc: "Track site grading duty cycles, detect unauthorized out-of-boundary movement, and prevent machine over-exertion on massive earthwork projects.",
        icon: Layers,
      },
      {
        title: "Cranes & Mobile Boom Cranes",
        desc: "Continuous operational hours tracking, high-frequency GPS positioning, and movement alerts for high-value hoisting equipment on urban and highway sites.",
        icon: HardHat,
      },
      {
        title: "Road Rollers & Soil Compactors",
        desc: "Verify actual compaction runtime against project milestones, prevent operator idle time, and automate preventive maintenance logs.",
        icon: Sliders,
      },
      {
        title: "Concrete Transit Mixers & Pumps",
        desc: "Monitor drum rotation, transit travel times, waiting queues at pour locations, and engine runtime to prevent batch spoilage and project bottlenecks.",
        icon: Truck,
      },
      {
        title: "Dump Trucks & Heavy Tippers",
        desc: "Real-time route tracking, automated loading-to-dumping trip cycles, geofenced dump zone compliance, and live fuel drop detection.",
        icon: Gauge,
      },
      {
        title: "Drilling & Tunnelling Equipment",
        desc: "Track subterranean and foundation drilling hours, buffer telemetry in deep cuts with offline flash memory, and monitor operating temperatures.",
        icon: Pickaxe,
      },
      {
        title: "Heavy Equipment Rental Fleets",
        desc: "Generate automated, tamper-proof daily working hour sheets with zero electrical wire tapping, ensuring dispute-free client invoicing.",
        icon: FileText,
      },
    ],
    pairedHardware: {
      name: "VTX 10 C & AST3Rc Dual Architecture",
      model: "VTX 10 C + AST3Rc",
      tagline: "Wired Telematics + Fuel Sensor Ports & Wire-Free Vibration Work Hour Sensing",
      image: "/solution/AST3Rc.png",
      productHref: "/products/ast3rc",
      datasheetUrl: "/solution/AST3R-ac_Product-Specs.pdf",
      specs: [
        { label: "Vehicle Telematics", value: "VTX 10 C 6–30V DC with 10s high-frequency GPS polling" },
        { label: "Fuel Integration", value: "High-precision digital capacitive fuel probe interface" },
        { label: "Work Hour Sensing", value: "AST3Rc wire-free 3-axis vibration engine ON/OFF sensing" },
        { label: "Internal Battery", value: "5200 mAh rechargeable battery (15–25 months autonomy)" },
        { label: "Environmental Rating", value: "IP67 waterproof and dustproof heavy industrial housing" },
        { label: "Data Security", value: "Internal non-volatile flash memory for offline site buffering" },
      ],
    },
    faqs: [
      {
        q: "How does Sensel provide both wired telematics and wire-free equipment tracking?",
        a: "Sensel offers a modular approach: on road vehicles, transit mixers, and dump trucks, our wired VTX 10 C telematics unit provides live ignition status, route tracking, and digital fuel level sensor integration. On heavy plant machinery such as excavators, cranes, rollers, and generators, our AST3Rc provides wire-free vibration-based work hour monitoring without splicing into vehicle wiring or voiding OEM warranties.",
      },
      {
        q: "How does the fuel monitoring system prevent diesel theft on construction sites?",
        a: "Sensel integrates calibrated digital fuel probes directly with the VTX 10 C unit. The system continuously measures fuel levels with millimeter accuracy. If a sudden drop in fuel occurs (whether the engine is running or parked overnight), the platform immediately triggers real-time SMS, email, and app alarms with exact location timestamps.",
      },
      {
        q: "Can the system differentiate between active machine work and engine idling?",
        a: "Yes. By analyzing vibration amplitude and frequency patterns on the AST3Rc (or ignition and RPM data on wired units), Sensel accurately distinguishes between active productive operation and non-productive engine idling. This gives site managers clear visibility to curb excess fuel waste.",
      },
      {
        q: "How does Sensel handle equipment operating in remote tunnels or areas with poor cellular coverage?",
        a: "All Sensel telematics units are equipped with high-capacity non-volatile flash memory. When machines operate in basements, underground tunnelling stretches, or remote valleys without cellular coverage, all GPS coordinates, fuel data, and work-hour logs are safely buffered offline. As soon as connectivity is restored, the unit automatically uploads all cached data to the cloud.",
      },
      {
        q: "Can we track equipment rental hours and export automated billing sheets?",
        a: "Yes. The Sensel platform generates automated shift-wise, daily, and monthly utilization reports detailing actual engine operating hours, start/stop timestamps, and idle durations. These tamper-proof reports can be exported as Excel or PDF to ensure fast, dispute-free billing between equipment rental providers and contractors.",
      },
    ],
  },

  mining: {
    slug: "mining",
    categoryLabel: "Mining & Heavy Quarrying",
    title: "Mining & Quarrying (Cement & Minerals)",
    badge: "Harsh & Dust-Heavy Ops",
    headline: "Turnaround time accountability, weighbridge payload sync & haul road logistics.",
    description: "Open-cast mines, limestone quarries, and cement processing plants move immense volumes of heavy minerals daily. Sensel delivers heavy-duty, IP67 dustproof and vibration-resistant telematics to track tippers, streamline pit-to-crusher cycle times, sync with digital weighbridges, and eliminate unauthorized off-route dumping.",
    challengeTitle: "The Mining & Quarrying Challenge",
    challengeText: "Mining fleets endure extreme operating conditions: deep open pits with zero network reception, abrasive mineral dust, high-impact rock loading, and continuous haul road vibration. Unmonitored haul trucks suffer from long loading queues, fuel pilferage, and unauthorized dumping along remote routes, costing millions in lost throughput.",
    solutionTitle: "Sensel End-to-End Mining Telemetry",
    solutionText: "Sensel’s heavy-duty telematics units combine GPS L1 precision, deep-pit offline flash buffering, and digital weighbridge ERP synchronization. Fleet dispatchers gain real-time visibility into loading times, transit cycles, dump turnaround times (TAT), and driver speed compliance in hazardous quarry environments.",
    image: "/solution/cement-mining.jpg",
    stats: [
      { value: "28%", label: "Turnaround Time (TAT) Gain", desc: "Optimized haul cycle queues" },
      { value: "Zero Loss", label: "Deep Pit Flash Buffer", desc: "Non-volatile memory syncs on emergence" },
      { value: "100%", label: "Weighbridge Sync", desc: "Direct ERP and payload integration" },
      { value: "IP67", label: "Rugged Encapsulation", desc: "Immune to abrasive limestone dust" },
    ],
    useCases: [
      {
        title: "Dumper & Tipper Haul Cycles",
        desc: "Track loading, transit, waiting, and dumping times to balance excavator deployment and eliminate bottleneck delays.",
        icon: Clock,
      },
      {
        title: "Weighbridge Automation",
        desc: "Automatically pair truck GPS and RFID tags with gross weighbridge readings to prevent payload fraud.",
        icon: Database,
      },
      {
        title: "Off-Route Dumping Prevention",
        desc: "Define strict geofence travel corridors; instant alarms trigger if a tipper offloads outside approved dump zones.",
        icon: AlertTriangle,
      },
      {
        title: "Quarry Speed Compliance",
        desc: "Enforce site speed limits on steep haul ramps to prevent rollover accidents and maintain mandatory safety protocols.",
        icon: Gauge,
      },
    ],
    pairedHardware: {
      name: "AST3Rc & VTX 10 C Mining Units",
      model: "AST3Rc / VTX 10 C",
      tagline: "IP67 Ruggedized • Weighbridge API • High-Shock Vibration Resistant",
      image: "/solution/AST3Rc.png",
      productHref: "/products/ast3rc",
      datasheetUrl: "/solution/AST3R-ac_Product-Specs.pdf",
      specs: [
        { label: "Durability", value: "Industrial IP67 dustproof and waterproof sealed" },
        { label: "Cellular & GNSS", value: "GPS L1 <2.5m CEP with GSM cellular triangulation" },
        { label: "Data Buffering", value: "Thousands of offline tracking events stored" },
        { label: "Power Input", value: "Wire-free 5200 mAh battery OR 6–30V vehicle power" },
        { label: "Certifications", value: "CE Certified & RoHS environmental compliance" },
        { label: "Temperature", value: "-10°C to +60°C operating thermal window" },
      ],
    },
    faqs: [
      {
        q: "How does Sensel handle mining areas with no cellular coverage?",
        a: "Sensel devices feature heavy-duty internal non-volatile memory buffers. When trucks descend into deep pits or dead zones, all telemetry, timestamps, and trip events are safely stored. As soon as the vehicle returns to pit rims or weighbridges, data immediately synchronizes.",
      },
      {
        q: "Can this solution integrate with our existing weighbridge software?",
        a: "Yes. Sensel provides open REST APIs and pre-built connectors to integrate vehicle telemetry, arrival timestamps, and driver IDs directly with weighbridge systems, SAP, Oracle, and custom ERPs.",
      },
      {
        q: "Are the devices durable enough for rock blasting and abrasive dust?",
        a: "Our mining hardware features rugged IP67 sealed housings tested against high-amplitude vibration, caustic limestone and coal dust, and direct pressure-washing.",
      },
      {
        q: "Can we detect unauthorized fuel siphoning on mining haul trucks?",
        a: "Yes. By pairing our VTX 10 C telematics unit with digital fuel level probes, the system detects sudden fuel level drops and alerts security teams instantly.",
      },
    ],
  },

  "cold-chain": {
    slug: "cold-chain",
    categoryLabel: "Last-Mile Cold Chain Monitoring",
    title: "Last-Mile Cold Chain Logistics",
    badge: "Real-Time Temperature & Portal Tracker",
    headline: "Live temperature status, deviation alerts & end-to-end delivery visibility on the Sensel Portal.",
    description: "Refrigerated last-mile delivery vehicles require unbroken temperature integrity from dispatch hubs to retail dispensaries, hospitals, and local distribution points. Sensel’s Portal Tracker with real-time temperature monitoring delivers continuous thermal tracking, live excursion alerts, exact route visibility, and trip-wise compliance logs for pharmaceuticals, vaccines, dairy, and frozen foods.",
    challengeTitle: "The Last-Mile Cold Chain Challenge",
    challengeText: "The final delivery leg represents the highest risk in cold chain logistics. Frequent multi-stop door openings, unpredictable urban traffic delays, cooling compressor cut-offs, and driver errors cause sudden temperature spikes. Without real-time visibility into cargo conditions on the road, dispatchers only discover spoiled consignments upon delivery—resulting in rejected shipments, safety risks, and regulatory non-compliance.",
    solutionTitle: "Sensel Portal Tracker: Real-Time Temperature Monitoring",
    solutionText: "Sensel’s Portal Tracker pairs compact in-vehicle telematics with calibrated digital temperature probes to continuously stream thermal readings, GPS coordinates, and movement data to the Sensel cloud portal. Dispatchers and quality managers gain live temperature dashboards, instant deviation notifications, turn-by-turn route tracking, and automated audit-ready trip reports.",
    image: "/solution/rechargeable-asset-tracker.jpg",
    stats: [
      { value: "±0.5°C", label: "Sensor Thermal Precision", desc: "Calibrated digital probe accuracy" },
      { value: "Real-Time", label: "Sensel Portal Updates", desc: "Live vehicle location & temperature status" },
      { value: "Instant", label: "Deviation Alerts", desc: "Immediate SMS & app excursion alerts" },
      { value: "100%", label: "Trip Compliance Reports", desc: "Audit-ready cold chain verification logs" },
    ],
    useCases: [
      {
        title: "Pharmaceuticals & Vaccine Delivery",
        desc: "Maintain strict +2°C to +8°C or deep-freeze thresholds during hospital and pharmacy last-mile drops with real-time temperature excursion notifications.",
        icon: Thermometer,
      },
      {
        title: "Dairy & Fresh Food Distribution",
        desc: "Continuous multi-stop thermal monitoring for refrigerated vans delivering milk, butter, and perishables across urban and regional retail networks.",
        icon: Snowflake,
      },
      {
        title: "Frozen Foods & Ice Cream Logistics",
        desc: "Keep deep-frozen goods strictly below -18°C with live portal tracking, instant cooling loss alerts, and delivery route turnaround oversight.",
        icon: Package,
      },
      {
        title: "Live Deviation Alerts & Breach Notifications",
        desc: "Automated alerts triggered the second temperature breaches preset minimum or maximum thresholds, enabling immediate driver intervention.",
        icon: ShieldAlert,
      },
      {
        title: "Delivery Route & Vehicle Movement Visibility",
        desc: "Turn-by-turn vehicle tracking, estimated arrival times (ETA), stoppage detection, and route adherence on the Sensel live portal map.",
        icon: Truck,
      },
      {
        title: "Temperature History & Trip-Wise Compliance Reports",
        desc: "Download and export audit-ready PDF/Excel trip compliance logs detailing temperature graphs, duration within threshold, and delivery timestamps.",
        icon: FileText,
      },
    ],
    pairedHardware: {
      name: "AST3Rb Portal Tracker Unit",
      model: "AST3Rb",
      tagline: "Ultra-Slim 18mm • 2000 mAh Rechargeable • Calibrated Digital Probes • BLE & Cellular",
      image: "/solution/AST3Rb.png",
      productHref: "/products/ast3rb",
      datasheetUrl: "/solution/AST3Rb.pdf",
      specs: [
        { label: "Form Factor", value: "Ultra-slim 18 mm profile • lightweight 100 g for quick in-vehicle deployment" },
        { label: "Thermal Precision", value: "Digital temperature sensor calibrated to ±0.5°C (-30°C to +70°C)" },
        { label: "Internal Battery", value: "2000 mAh Rechargeable Lithium-Ion (10+ months autonomy)" },
        { label: "Live Reporting", value: "Continuous temperature & GPS streaming directly to Sensel Portal" },
        { label: "Data Buffering", value: "Non-volatile memory securely logs thermal data during cellular dead zones" },
        { label: "Alert Triggers", value: "Configurable high/low temperature excursion, door open, and low battery" },
      ],
    },
    faqs: [
      {
        q: "How does the Sensel Portal Tracker monitor temperature during last-mile deliveries?",
        a: "The Sensel tracker connects to calibrated digital temperature sensors installed inside the refrigerated vehicle cargo hold or cold box. It continuously samples and streams temperature readings and GPS coordinates to the Sensel web portal, giving dispatchers live visibility of cargo conditions and delivery progress.",
      },
      {
        q: "How do temperature deviation alerts work?",
        a: "Users can configure minimum and maximum temperature thresholds for specific cargo types (e.g., +2°C to +8°C for vaccines). If the temperature crosses these thresholds—due to cooling unit failure, prolonged door opening, or urban transit delays—the system instantly broadcasts SMS, email, and portal alerts to the fleet manager and driver.",
      },
      {
        q: "Can the system generate trip-wise temperature reports for customers and compliance audits?",
        a: "Yes. For every completed delivery or shift, the Sensel portal automatically generates downloadable PDF and Excel reports. These reports feature timestamped temperature trend graphs, maximum/minimum temperature records, delivery stoppage details, and proof of uninterrupted cold chain compliance.",
      },
      {
        q: "What types of last-mile vehicles and goods are supported?",
        a: "Sensel's solution is designed for all last-mile refrigerated vehicles including reefers, insulated delivery vans, refrigerated three-wheelers, and portable cold containers. It supports pharmaceuticals, biologics, vaccines, dairy products, meat, fresh seafood, and frozen confectionery.",
      },
      {
        q: "What happens to temperature logging if the vehicle enters a tunnel or low-network area?",
        a: "The tracker has onboard non-volatile memory that continuously records every temperature data point and GPS fix even when cellular connectivity drops. Once the vehicle re-enters network coverage, all buffered logs immediately synchronize with the Sensel portal without any data loss.",
      },
    ],
  },

  "hazardous-cargo": {
    slug: "hazardous-cargo",
    categoryLabel: "Regulated Dangerous Goods",
    title: "Hazardous Cargo, Petroleum & Chemicals",
    badge: "PESO & AIS-140 Compliant",
    headline: "Safe-to-load verification, driver fatigue alarms & emergency panic SOS response.",
    description: "Transporting volatile petroleum, LPG, toxic chemicals, and dangerous goods requires zero room for error. Sensel’s Fleet Smart™ hardware and platform provide 10-second live tracking, automated Safe-to-Load (STL) checklists, in-cabin emergency SOS triggers, and journey risk management to guarantee road safety and strict PESO compliance.",
    challengeTitle: "The Dangerous Goods Transportation Challenge",
    challengeText: "A tanker accident involving flammable fuels or toxic gases causes catastrophic environmental, financial, and human loss. Regulatory authorities mandate strict compliance with AIS-140, driver working hour limits, speed governance, and emergency response mechanisms. Fleets need real-time vigilance over driver fatigue, sudden route deviations, and cargo tampering.",
    solutionTitle: "Sensel Fleet Smart™ Hazardous Cargo Suite",
    solutionText: "Sensel’s VTX 10 C telematics unit delivers 10-second high-frequency telemetry, hardwired panic SOS switches, and multi-sensor interfaces. Combined with our Safe-to-Load digital validation and Journey Risk Management (JRM), fleet managers enforce zero-tolerance safety policies.",
    image: "/solution/hazardous-cargo.jpg",
    stats: [
      { value: "10-Sec", label: "Live Telemetry Interval", desc: "High-frequency tracking precision" },
      { value: "100%", label: "AIS-140 & PESO Aligned", desc: "Full statutory regulatory compliance" },
      { value: "6–30V", label: "Wide Input Voltage", desc: "Heavy commercial commercial vehicle ready" },
      { value: "Instant", label: "Cabin Panic Response", desc: "Dedicated emergency SOS broadcast" },
    ],
    useCases: [
      {
        title: "Petroleum & Fuel Road Tankers",
        desc: "Live tracking of petrol, diesel, and ATF carriers with automated geofence entry and exit alerts at retail outlets.",
        icon: Truck,
      },
      {
        title: "Safe-to-Load (STL) Checklists",
        desc: "Digital terminal entry validation ensuring vehicle fitness, fire extinguisher status, and driver certifications.",
        icon: CheckCircle2,
      },
      {
        title: "Driver Fatigue & In-Cabin Alerting",
        desc: "Monitor continuous driving hours and trigger audible in-cabin reminders when rest breaks are required.",
        icon: Clock,
      },
      {
        title: "Emergency SOS Panic Integration",
        desc: "Hardwired cabin emergency button instantly routes distress coordinates to central response centers.",
        icon: ShieldAlert,
      },
    ],
    pairedHardware: {
      name: "VTX 10 C Hazardous Cargo Unit",
      model: "VTX 10 C",
      tagline: "6–30V DC • Panic SOS • Fuel & Temp Ports • 128 MB Memory",
      image: "/solution/VTX10c.png",
      productHref: "/products/vtx10c",
      datasheetUrl: "/solution/VTX10c.pdf",
      specs: [
        { label: "Voltage Input", value: "Wide 6V to 30V DC input with surge protection" },
        { label: "Internal Battery", value: "Built-in backup battery (up to 5 hours runtime)" },
        { label: "Emergency Ports", value: "Dedicated Panic / SOS button switch interface" },
        { label: "Sensor Ports", value: "Fuel level sensor, temperature probe, A/C digital input" },
        { label: "Internal Memory", value: "128 MB flash memory for deep offline buffering" },
        { label: "Reporting Rate", value: "Configurable down to 10-second live updates" },
      ],
    },
    faqs: [
      {
        q: "Does Sensel meet PESO and AIS-140 standards for hazardous cargo?",
        a: "Yes. Our telematics hardware and software architecture are fully aligned with AIS-140 government safety requirements and PESO guidelines for petroleum and chemical carriers.",
      },
      {
        q: "How does the emergency panic SOS button operate?",
        a: "When the driver presses the cabin-mounted panic button, the VTX 10 C instantly overrides regular polling to broadcast immediate priority alarms with exact GPS coordinates to both company dispatchers and emergency services.",
      },
      {
        q: "What is the Safe-to-Load (STL) digital workflow?",
        a: "Safe-to-Load is an automated digital inspection protocol. Drivers and terminal inspectors complete an electronic checklist (checking tyre pressure, spark arrestors, fire extinguishers, driver fitness) before terminal gates open for loading.",
      },
      {
        q: "Can the system detect fuel siphoning or tank tampering?",
        a: "Yes. The VTX 10 C interfaces directly with high-precision digital fuel level sensors, triggering alarms if fuel levels drop abruptly while the engine is parked or moving.",
      },
    ],
  },

  logistics: {
    slug: "logistics",
    categoryLabel: "Enterprise Logistics & Supply Chain",
    title: "Logistics & Supply Chain Fleet Management",
    badge: "Fleet-Smart™ Enterprise Telematics",
    headline: "Fuel intelligence, journey risk management, automated gatepass, ETA tracking & bi-directional SAP sync.",
    description: "Sensel delivers an integrated, enterprise-grade telematics ecosystem for long-haul freight, distribution fleets, and 3PL supply chains. Built to solve modern transport challenges, our Fleet-Smart™ platform combines high-precision fuel monitoring, digital gatepass workflows with customer notifications, automated trip scheduling, driver safety analytics, and seamless SAP/ERP data synchronization.",
    challengeTitle: "The Modern Logistics Operational Challenge",
    challengeText: "Logistics and freight enterprises contend with volatile diesel costs, unpredictable transit delays, cargo security threats, driver turnover, and manual gatehouse bottlenecks. Without real-time visibility and automated system integration, logistics managers face rampant fuel siphoning, harsh driving wear, disputed detention charges, and delayed customer deliveries.",
    solutionTitle: "Sensel Fleet-Smart™ Comprehensive Logistics Suite",
    solutionText: "Sensel’s unified Fleet-Smart™ suite synchronizes on-road vehicles with backend dispatch and enterprise ERPs. Leveraging certified hardware (VTX 10 C / VTX 10B) and dual-server cloud redundancy, our solution automates load dispatching, eliminates fuel theft, enforces route corridors with Journey Risk Management (JRM), sends live tracking links to consignees, and empowers drivers and transporters via dedicated mobile applications.",
    image: "/solution/logistics/fleet-tracking-dashboard.png",
    stats: [
      { value: "99.5%", label: "Fuel Monitoring Precision", desc: "Digital sensors detect siphoning instantly" },
      { value: "35%+", label: "Turnaround Time (TAT) Gain", desc: "Digital gatepass & automated routing" },
      { value: "100%", label: "Bi-Directional SAP Integration", desc: "Automatic invoice & trip data sync" },
      { value: "24x7", label: "Dual Cloud Redundancy", desc: "Zero downtime uninterrupted tracking" },
    ],
    useCases: [
      {
        title: "Digital Gatepass & Consignee Delivery Intimation",
        desc: "Automate outbound dispatch with OTP-based delivery verification, live tracking links, and real-time detention monitoring at customer unloading docks.",
        icon: QrCode,
      },
      {
        title: "Journey Risk Management (JRM) & Hazard Alerts",
        desc: "Pre-mapped transit corridors identifying accident blackspots, steep gradients, sharp blind curves, and approved safe parking/rest locations with in-cab alerts.",
        icon: ShieldAlert,
      },
      {
        title: "Dynamic Route Optimization & Deviation Tracking",
        desc: "Automated route planning, multi-destination load balancing, strict geofence corridor adherence, and instant alerts upon unauthorized route divergence.",
        icon: Route,
      },
      {
        title: "Driver Safety Scorecards & RAG Dashboards",
        desc: "Track overspeeding, harsh acceleration, sudden braking, and excessive idling with composite Red-Amber-Green (RAG) driver performance ratings.",
        icon: Gauge,
      },
      {
        title: "Enterprise SAP / ERP Consignment Synchronization",
        desc: "Bi-directional data exchange connecting SAP sales orders and invoices directly to vehicle allocations, gatepasses, and automated electronic Proof of Delivery (ePOD).",
        icon: Database,
      },
      {
        title: "Automated Vehicle Maintenance & Document Renewals",
        desc: "Centralized tracking of insurance, national permits, fitness certificates, and pollution renewals alongside engine odometer-based preventative service schedules.",
        icon: CalendarCheck,
      },
    ],
    pairedHardware: {
      name: "VTX 10 C Commercial Telematics Unit",
      model: "VTX 10 C / VTX 10B",
      tagline: "AIS-140 Compliant • Digital Fuel Sensor Port • 2-Way Hands-Free Voice • Dual Server",
      image: "/solution/VTX10c.png",
      productHref: "/products/vtx10c",
      datasheetUrl: "/solution/VTX10c.pdf",
      specs: [
        { label: "Power Input", value: "9V to 36V DC wide operating range with transient surge protection" },
        { label: "Sensor Support", value: "RS232/RS485 digital fuel sensors, temperature probes, RFID card reader" },
        { label: "Safety Diagnostics", value: "Internal 3-axis accelerometer & gyroscope for driving violation detection" },
        { label: "Cellular & Cloud", value: "4G LTE Cat 1 with 2G fallback & dual-host cloud server redundancy" },
        { label: "Voice Communication", value: "Hands-free two-way voice calling & in-cabin multilingual audio playback" },
        { label: "Engine Immobilizer", value: "Remote digital output to immobilize vehicle during unauthorized movement" },
      ],
    },
    faqs: [
      {
        q: "How does Sensel's fuel monitoring system prevent diesel theft and siphoning in logistics fleets?",
        a: "Sensel connects high-precision digital capacitive fuel sensors directly to the VTX 10 C telematics unit. The system continuously samples fuel volume with millimeter precision, cross-referencing fuel level with GPS speed and engine ignition. If an abrupt fuel drop is detected—whether the vehicle is parked in a transit yard or idling at a highway stop—the system immediately sounds an in-cab buzzer, fires SMS/email alerts to fleet dispatchers, and records the exact volume, timestamp, and location coordinates.",
      },
      {
        q: "How does the Digital Gatepass workflow work and how are customers notified?",
        a: "When a vehicle is loaded and assigned to an invoice, the dispatcher generates a Digital Gatepass in the Sensel portal. The customer receives an automated SMS and email containing a secure live-tracking link, vehicle details, and estimated time of arrival (ETA). Upon arrival at the destination, the consignee verifies the shipment using an OTP-based authentication workflow, accurately logging entry, unloading, and departure timestamps to eliminate detention disputes.",
      },
      {
        q: "How does Sensel integrate with enterprise SAP / ERP systems?",
        a: "Sensel provides robust REST APIs and direct database connectors for bi-directional SAP and ERP synchronization. Sales orders and delivery notes generated in SAP automatically populate available truck schedules in Sensel LogiFlow. Once the vehicle departs, real-time GPS locations, trip milestones, and electronic Proof of Delivery (ePOD) confirmations are synced back into SAP without manual intervention.",
      },
      {
        q: "What is Journey Risk Management (JRM) and what features does it include?",
        a: "Journey Risk Management (JRM) is an advanced safety framework that maps transportation corridors to identify high-risk road segments. Sensel's JRM maps accident blackspots, blind corners, steep descents, hazardous rail crossings, and authorized resting/parking hubs. As the vehicle approaches high-risk zones, the VTX 10 C delivers real-time voice alerts to the driver while dispatchers monitor corridor adherence on a dedicated JRM Supervisor Dashboard.",
      },
      {
        q: "What mobile applications does Sensel provide for logistics operations?",
        a: "Sensel provides an integrated suite of purpose-built mobile applications: the Driver App (for viewing assigned trip sheets, turn-by-turn navigation, reporting delays, and recording delivery/return articles), the Transporter App (for 3PL fleet owners to monitor leased trucks and performance), the Security/Gatepass App (for yard security to scan and validate vehicle entry/exit), and the Administrator/Supervisor App (for fleet managers to monitor live violations and trip exceptions on the go).",
      },
    ],
  },

  "enterprise-fleet": {
    slug: "enterprise-fleet",
    categoryLabel: "Commercial Transportation",
    title: "Enterprise Fleet & Commercial Transport",
    badge: "Fleet Smart™ Cloud Platform",
    headline: "End-to-end fleet diagnostics, digital fuel monitoring & intelligent routing.",
    description: "Managing large corporate vehicle fleets, staff buses, distribution trucks, and third-party logistics partners requires real-time intelligence. Sensel’s unified Fleet Smart™ platform centralizes live vehicle health, digital fuel level tracking with siphoning alerts, preventative maintenance scheduling, and driver performance dashboards.",
    challengeTitle: "The Enterprise Fleet Management Challenge",
    challengeText: "Commercial fleet operators grapple with volatile fuel costs, unpredictable vehicle breakdowns, driver route deviations, and administrative overhead. Traditional manual logs fail to detect fuel siphoning, excessive idling, or harsh driving that accelerates tyre and brake wear.",
    solutionTitle: "Unified Fleet Telematics & Fuel Intelligence",
    solutionText: "Sensel’s VTX 10 C telematics unit connects with digital fuel probes and vehicle ignition to stream high-precision data to our Fleet Smart™ cloud platform. Fleet managers access real-time vehicle dispatch maps, trip replays, fuel consumption graphs, and automated preventative maintenance alerts.",
    image: "/solution/hazardous-cargo.jpg",
    stats: [
      { value: "22%+", label: "Average Fuel Savings", desc: "Detected siphoning and reduced idling" },
      { value: "50,000+", label: "Connected Vehicles", desc: "Trusted by India's top corporate fleets" },
      { value: "99.8%", label: "Cloud Platform SLA", desc: "Continuous enterprise telemetry uptime" },
      { value: "10-Sec", label: "Live Polling Interval", desc: "Real-time fleet tracking accuracy" },
    ],
    useCases: [
      {
        title: "Digital Fuel Level & Siphon Alarms",
        desc: "Continuous tank monitoring alerts dispatch immediately if fuel levels drop unexpectedly while parked or moving.",
        icon: Gauge,
      },
      {
        title: "Intelligent Route Optimization",
        desc: "Live route tracking, automated ETA calculation, and geofence milestone alerts for FMCG and retail delivery fleets.",
        icon: Sliders,
      },
      {
        title: "Driver Behavior Scoring",
        desc: "Monitor harsh acceleration, abrupt braking, cornering, and overspeeding to train drivers and reduce accident rates.",
        icon: Award,
      },
      {
        title: "Preventative Maintenance Scheduling",
        desc: "Automate oil change, tyre rotation, and fitness certificate renewal reminders based on true odometer readings.",
        icon: Building2,
      },
    ],
    pairedHardware: {
      name: "VTX 10 C Commercial Telematics Unit",
      model: "VTX 10 C",
      tagline: "High-precision GPS L1 • Multi-sensor interface • 128MB Memory",
      image: "/solution/VTX10c.png",
      productHref: "/products/vtx10c",
      datasheetUrl: "/solution/VTX10c.pdf",
      specs: [
        { label: "Voltage Input", value: "Wide 6V to 30V DC input with vehicle surge suppression" },
        { label: "Fuel Integration", value: "High-accuracy capacitive fuel level probe interface" },
        { label: "Live Updates", value: "10-second live polling interval for seamless tracking" },
        { label: "Battery Backup", value: "Internal rechargeable lithium battery (up to 5 hours)" },
        { label: "Data Storage", value: "128 MB non-volatile flash memory for offline events" },
        { label: "Certifications", value: "AIS-140 and Automotive Grade CE Certified" },
      ],
    },
    faqs: [
      {
        q: "How does the fuel monitoring system prevent fuel theft?",
        a: "Sensel integrates calibrated digital fuel sensors that read fuel levels with millimeter precision. If fuel drops suddenly without corresponding engine running hours, the platform immediately triggers an audible alarm and SMS alert.",
      },
      {
        q: "Can Fleet Smart integrate with our existing ERP or TMS software?",
        a: "Yes. Sensel provides comprehensive REST APIs that allow two-way synchronization with SAP, Oracle, Microsoft Dynamics, and custom transport management systems (TMS).",
      },
      {
        q: "Can we track both company-owned and third-party contractor trucks?",
        a: "Yes. Sensel supports multi-tenant fleet hierarchies, enabling you to onboard vendor trucks with restricted dashboard access while viewing total capacity on your master dashboard.",
      },
      {
        q: "Does the system monitor driver driving behavior?",
        a: "Yes. Built-in 3-axis accelerometers detect harsh braking, rapid acceleration, overspeeding, and prolonged idling, producing a driver scorecard that helps reward safe drivers.",
      },
    ],
  },
};

/* ─────────────────────────────────────────────────────────────
   Slug Normalizer & Helper
   ───────────────────────────────────────────────────────────── */
function getIndustryData(rawSlug: string): IndustryDetailData {
  const slug = rawSlug.toLowerCase().trim();

  if (industriesDatabase[slug]) {
    return industriesDatabase[slug];
  }

  // Common aliases
  if (slug.includes("construct")) return industriesDatabase["construction"];
  if (slug.includes("mining") || slug.includes("cement")) return industriesDatabase["mining"];
  if (slug.includes("cold") || slug.includes("pharma")) return industriesDatabase["cold-chain"];
  if (slug.includes("hazard") || slug.includes("chemical") || slug.includes("tanker")) return industriesDatabase["hazardous-cargo"];
  if (slug.includes("logic") || slug.includes("freight") || slug.includes("rail") || slug.includes("container")) return industriesDatabase["logistics"];
  if (slug.includes("fleet") || slug.includes("transport")) return industriesDatabase["enterprise-fleet"];

  // Default fallback
  return industriesDatabase["construction"];
}

const otherIndustriesList = [
  { slug: "mhe-monitoring-warehouses", title: "MHE Monitoring for Warehouses", icon: Warehouse },
  { slug: "construction", title: "Construction & Infrastructure", icon: HardHat },
  { slug: "mining", title: "Mining & Quarrying", icon: Pickaxe },
  { slug: "cold-chain", title: "Cold Chain & Pharma", icon: Snowflake },
  { slug: "hazardous-cargo", title: "Hazardous & Chemicals", icon: ShieldAlert },
  { slug: "logistics", title: "Logistics & Rail Freight", icon: Package },
];

export default function IndustryDetailPage({
  params: paramsPromise,
}: {
  params: Promise<{ slug: string }>;
}) {
  const params = React.use(paramsPromise);
  const { openDemoModal } = useDemoModal();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const normalizedSlug = params.slug.toLowerCase().trim();
  if (
    normalizedSlug === "mhe-monitoring-warehouses" ||
    normalizedSlug.includes("mhe") ||
    normalizedSlug.includes("warehouse") ||
    normalizedSlug.includes("forklift")
  ) {
    return <MheMonitoringWarehousesView />;
  }

  const data = getIndustryData(params.slug);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-white selection:bg-primary/20 selection:text-primary">

      {/* ═══════════════════════════════════════════════════════════════
          HERO SECTION (DARK ENTERPRISE TECH - BALANCED SPACIOUS FIT)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden min-h-[100dvh] lg:h-screen lg:min-h-[640px] flex items-center justify-center pt-24 pb-8 sm:pt-26 sm:pb-10 lg:pt-20 lg:pb-6 border-b border-slate-800">
        
        {/* Subtle grid pattern & glowing mesh */}
        <div 
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/15 rounded-full blur-[130px] pointer-events-none -z-10" />
        <div className="absolute bottom-0 right-10 w-[350px] h-[350px] bg-blue-600/10 rounded-full blur-[110px] pointer-events-none -z-10" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">

          {/* Integrated Breadcrumbs Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 pb-2.5 mb-4 sm:mb-5 border-b border-slate-800/80">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight className="h-3 w-3 text-slate-600" />
              <Link href="/industries" className="hover:text-white transition-colors">Industries</Link>
              <ChevronRight className="h-3 w-3 text-slate-600" />
              <span className="text-primary font-semibold">{data.title}</span>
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
          <div className="max-w-4xl space-y-4 sm:space-y-4.5">
            
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3.5 py-0.5 sm:py-1 text-xs font-bold text-primary tracking-wide uppercase">
                <Cpu className="h-3.5 w-3.5" />
                {data.categoryLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-0.5 sm:py-1 text-xs font-semibold text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {data.badge}
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-2xl sm:text-3xl lg:text-[2.6rem] font-extrabold tracking-tight text-white leading-[1.17]">
              IoT &amp; Telematics for{" "}
              <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
                {data.title}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm lg:text-[15px] text-slate-300 leading-relaxed font-normal max-w-3xl">
              {data.description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-2 sm:pt-2.5">
              <button
                type="button"
                onClick={() => openDemoModal(`${data.title} Industry Consultation`)}
                className="inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold bg-primary text-white hover:bg-primary/90 h-10 sm:h-11 px-5 sm:px-6 transition-all shadow-md shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Request Custom Demo</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <Link
                href={data.pairedHardware.productHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold border border-white/20 bg-white/5 hover:bg-white/10 text-white backdrop-blur-sm h-10 sm:h-11 px-4 sm:px-5 transition-all hover:-translate-y-0.5"
              >
                <span>View {data.pairedHardware.model} Hardware</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </Link>
            </div>

            {/* Key Proof-Point Stats Grid */}
            <div className={`grid grid-cols-2 ${data.stats.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-4"} gap-3 sm:gap-4 pt-4 sm:pt-5 max-w-4xl`}>
              {data.stats.map((st, i) => (
                <div key={i} className="p-3.5 sm:p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
                  <p className="text-xl sm:text-2xl font-black text-white">{st.value}</p>
                  <p className="text-[11px] sm:text-xs font-bold text-primary mt-0.5 sm:mt-1">{st.label}</p>
                  <p className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5 leading-snug">{st.desc}</p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          CHALLENGE & SOLUTION DEEP DIVE (WITH REAL PHOTO)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-14 sm:py-20 bg-[#090d16] border-b border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left: Operational Photography Showcase */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-slate-950 aspect-[4/3] shadow-2xl group">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ backgroundImage: `url('${data.image}')` }}
                  aria-label={data.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/40 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-black/75 backdrop-blur-md border border-white/15">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-primary">{data.categoryLabel}</p>
                  <p className="text-xs font-bold text-white mt-0.5">{data.headline}</p>
                </div>
              </div>
            </div>

            {/* Right: Challenge & Solution Cards */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Challenge Card */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-7 hover:border-white/20 transition-all">
                <div className="flex items-center gap-2.5 text-amber-400 mb-3">
                  <AlertTriangle className="h-5 w-5 shrink-0" />
                  <h3 className="text-base sm:text-lg font-bold text-white">{data.challengeTitle}</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  {data.challengeText}
                </p>
              </div>

              {/* Solution Card */}
              <div className="rounded-2xl border border-primary/30 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-6 sm:p-7">
                <div className="flex items-center gap-2.5 text-primary mb-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <h3 className="text-base sm:text-lg font-bold text-white">{data.solutionTitle}</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  {data.solutionText}
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          LOGISTICS DEDICATED 11 CORE SOLUTIONS & FEATURES SUITE
          ═══════════════════════════════════════════════════════════════ */}
      {data.slug === "logistics" && (
        <section className="py-16 sm:py-24 bg-[#070b14] border-b border-slate-800 relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="max-w-3xl mx-auto text-center space-y-3 mb-14 sm:mb-16">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/15 text-primary border border-primary/30">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                Fleet-Smart™ Enterprise Logistics
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Comprehensive Logistics Fleet Management &amp; Operational Telematics
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
                An enterprise-grade telematics ecosystem uniting road vehicles, drivers, dispatchers, and SAP ERP systems to guarantee on-time delivery, slash diesel wastage, and eliminate transit risk.
              </p>
            </div>

            {/* 11 Pillars Bento Layout */}
            <div className="space-y-8 lg:space-y-10">

              {/* ─────────────────────────────────────────────────────────
                  1. FUEL MONITORING & ANTI-THEFT
                  ───────────────────────────────────────────────────────── */}
              <div className="bg-slate-900/85 border border-slate-700/80 p-6 sm:p-8 lg:p-10 rounded-3xl shadow-2xl backdrop-blur-xl hover:border-amber-400/50 transition-all duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30">
                        <Fuel className="w-3.5 h-3.5 text-amber-400" />
                        Pillar 01 • Anti-Siphoning &amp; OPEX Control
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                      High-Precision Fuel Monitoring &amp; Theft Detection
                    </h3>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Fuel constitutes 40–50% of commercial transport expenditure. Sensel’s digital capacitive probes deliver 99.5% volumetric accuracy, cross-referencing fuel level fluctuations against ignition states, engine load, and GPS speed to stop fuel pilferage in its tracks.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Real-Time Fuel Level Tracking</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Continuous millimeter-accurate fuel volume updates with temperature compensation.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Consumption &amp; Mileage Analytics</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Automated km/litre and litre/hour efficiency benchmarks across routes, loads, and drivers.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Fuel Theft &amp; Abnormal Drop Alerts</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Immediate sirens and instant SMS/app alerts upon unauthorized siphoning while parked or running.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Refueling &amp; Draining Reports</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Detailed logs verifying exact volume filled, fuel station location timestamp, and initial vs. final levels.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-2xl group">
                      <Image
                        src="/solution/image23.png"
                        alt="Sensel Real-Time Fuel Monitoring and Anti-Theft Telematics"
                        fill
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 500px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 right-3 bg-black/75 backdrop-blur-md border border-white/10 rounded-xl p-3">
                        <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider block">Real-Time Verification</span>
                        <p className="text-xs font-bold text-white">99.5% Volumetric Precision Digital Sensor</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ─────────────────────────────────────────────────────────
                  2. SAFETY DASHBOARD & DRIVER BEHAVIOR
                  ───────────────────────────────────────────────────────── */}
              <div className="bg-slate-900/85 border border-slate-700/80 p-6 sm:p-8 lg:p-10 rounded-3xl shadow-2xl backdrop-blur-xl hover:border-red-400/50 transition-all duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 order-2 lg:order-1">
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-2xl group">
                      <Image
                        src="/solution/logistics/supervisor-violation-panel.png"
                        alt="Sensel Safety Dashboard and Supervisor Violation Overview"
                        fill
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 500px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 right-3 bg-black/75 backdrop-blur-md border border-white/10 rounded-xl p-3">
                        <span className="text-[10px] font-mono text-red-400 uppercase tracking-wider block">Live Violation Panel</span>
                        <p className="text-xs font-bold text-white">Supervisor Safety Dashboard &amp; RAG Scores</p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-4 order-1 lg:order-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-red-500/15 text-red-300 border border-red-400/30">
                        <Gauge className="w-3.5 h-3.5 text-red-400" />
                        Pillar 02 • Risk Mitigation &amp; Safety
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                      Safety Dashboard &amp; Driver Behavior Monitoring
                    </h3>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Powered by high-frequency 3-axis accelerometers and gyroscopic sensors, the Safety Dashboard detects risky driving maneuvers second-by-second. Supervisors receive immediate violation feeds while drivers are scored automatically on a Red-Amber-Green (RAG) safety scale.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Overspeeding &amp; Corridor Limits</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Dynamic road speed limit enforcement with audible in-cab buzzer warnings.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Harsh Braking &amp; Acceleration</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Granular G-force logging to protect cargo integrity, reduce brake wear, and conserve fuel.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Harsh Cornering &amp; Roll-Over Risk</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Multi-axis lateral tilt detection to prevent trailer rollovers on expressway ramps.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Automated Driver RAG Scorecards</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Comprehensive weekly/monthly driver safety ranking to incentivize defensive driving.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ─────────────────────────────────────────────────────────
                  3 & 4. GATEPASS MANAGEMENT + ETA & DELAY ALERTS (2-COL)
                  ───────────────────────────────────────────────────────── */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* 3. Gatepass Management */}
                <div className="bg-slate-900/85 border border-slate-700/80 p-6 sm:p-8 rounded-3xl shadow-2xl backdrop-blur-xl hover:border-cyan-400/50 transition-all duration-300 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                        <QrCode className="w-3.5 h-3.5 text-cyan-400" />
                        Pillar 03 • Yard Automation
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                      Digital Gatepass Management &amp; OTP Verification
                    </h3>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Replace physical paperwork and congestion at factory or warehouse entry gates. Sensel generates tamper-proof Digital Gatepasses synced to invoice loads, dispatching instant customer notifications and live vehicle tracking links.
                    </p>

                    <div className="space-y-2.5 pt-2">
                      <div className="flex items-start gap-2 bg-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Automated Customer Dispatch Notifications</p>
                          <p className="text-[11px] text-slate-400">Sends SMS and email with consignee tracking links and driver contact details upon gate release.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 bg-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">OTP-Based Customer Delivery Authentication</p>
                          <p className="text-[11px] text-slate-400">Secured delivery confirmation requiring consignee OTP validation before unloading status triggers.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 bg-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Turnaround Time (TAT) &amp; Detention Tracking</p>
                          <p className="text-[11px] text-slate-400">Automated geofence timestamps for gate entry, dock placement, unloading duration, and departure.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. ETA & Delay Alerts */}
                <div className="bg-slate-900/85 border border-slate-700/80 p-6 sm:p-8 rounded-3xl shadow-2xl backdrop-blur-xl hover:border-sky-400/50 transition-all duration-300 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-sky-500/15 text-sky-300 border border-sky-400/30">
                        <Clock className="w-3.5 h-3.5 text-sky-400" />
                        Pillar 04 • SLA Assurance
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                      Predictive ETA &amp; Automated Delay Notifications
                    </h3>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Eliminate blind spots between dispatch and arrival. Sensel’s dynamic ETA engine evaluates real-time traffic congestion, highway tolls, driver rest halts, and terrain to maintain continuous delivery accuracy.
                    </p>

                    <div className="space-y-2.5 pt-2">
                      <div className="flex items-start gap-2 bg-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Dynamic Estimated Arrival Times (ETA)</p>
                          <p className="text-[11px] text-slate-400">Live recalculation of arrival windows factoring highway speeds and remaining transit distance.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 bg-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Proactive Delay &amp; Stoppage Alerts</p>
                          <p className="text-[11px] text-slate-400">Instant notification to dispatchers when vehicles encounter unpredicted bottlenecks or prolonged halts.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 bg-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Delivery Promise SLA Tracking</p>
                          <p className="text-[11px] text-slate-400">Benchmarking on-time delivery percentages (OTIF) across transporters, regional lanes, and customer DCs.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* ─────────────────────────────────────────────────────────
                  5 & 6. ROUTE OPTIMIZATION + JOURNEY RISK MANAGEMENT (JRM)
                  ───────────────────────────────────────────────────────── */}
              <div className="bg-slate-900/85 border border-slate-700/80 p-6 sm:p-8 lg:p-10 rounded-3xl shadow-2xl backdrop-blur-xl hover:border-emerald-400/50 transition-all duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                        <Route className="w-3.5 h-3.5 text-emerald-400" />
                        Pillars 05 &amp; 06 • Transit Intelligence
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                      Route Optimization, Corridor Geofencing &amp; Journey Risk Management (JRM)
                    </h3>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Sensel pairs automated multi-destination route planning with proactive Journey Risk Management. Logistics corridors are pre-mapped with designated accident blackspots, blind curves, steep mountain descents, and approved night-stay parking places.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Multi-Destination Route Planning</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Sequential drop optimization balancing vehicle cubic capacity, weight limits, and toll costs.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Corridor Deviation Monitoring</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Instant alerts when vehicles stray outside prescribed highway corridors or enter unapproved detour routes.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Accident Blackspot &amp; Hazard Alerts</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Real-time voice and dash warnings as vehicles approach documented high-fatality accident zones.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Approved Safe Parking &amp; Rest Areas</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Geo-tagged safe rest stops enforcing mandatory driver rest hours while discouraging risky roadside halts.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-2xl group">
                      <Image
                        src="/solution/logistics/jrm-route-risk.png"
                        alt="Journey Risk Management JRM Route Mapping and Hazard Blackspots"
                        fill
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 500px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 right-3 bg-black/75 backdrop-blur-md border border-white/10 rounded-xl p-3">
                        <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block">JRM Mapping</span>
                        <p className="text-xs font-bold text-white">Source-to-Destination Risk Assessment</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ─────────────────────────────────────────────────────────
                  7. MOBILE APPLICATIONS SUITE
                  ───────────────────────────────────────────────────────── */}
              <div className="bg-slate-900/85 border border-slate-700/80 p-6 sm:p-8 lg:p-10 rounded-3xl shadow-2xl backdrop-blur-xl hover:border-purple-400/50 transition-all duration-300">
                <div className="max-w-3xl mb-8 space-y-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-purple-500/15 text-purple-300 border border-purple-400/30">
                    <Smartphone className="w-3.5 h-3.5 text-purple-400" />
                    Pillar 07 • Role-Based Ecosystem
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    Dedicated Mobile Applications Suite
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    Sensel provides customized, lightweight mobile apps tailored for every operational stakeholder in the logistics lifecycle—connecting on-ground teams with cloud dispatchers in real time.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Driver App */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-purple-400/40 transition-colors space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
                      <Truck className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-white">Driver App</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Drivers view allocated trip sheets, navigate via approved routes, capture customer OTPs, record deliveries, and report return articles directly from the vehicle cab.
                    </p>
                    <ul className="text-[11px] text-slate-400 space-y-1 pt-1">
                      <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-purple-400" /> Allocated Trip Sheets</li>
                      <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-purple-400" /> Electronic POD (ePOD)</li>
                      <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-purple-400" /> Article Return Logging</li>
                    </ul>
                  </div>

                  {/* Transporter App */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-purple-400/40 transition-colors space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
                      <Users className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-white">Transporter App</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Dedicated portal for 3PL fleet vendors to accept freight indents, assign their own drivers, track payment settlement readiness, and monitor leased vehicle availability.
                    </p>
                    <ul className="text-[11px] text-slate-400 space-y-1 pt-1">
                      <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-purple-400" /> Fleet Capacity Indenting</li>
                      <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-purple-400" /> Driver Re-assignment</li>
                      <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-purple-400" /> Contractor Performance</li>
                    </ul>
                  </div>

                  {/* Security / Gatepass App */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-purple-400/40 transition-colors space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
                      <Shield className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-white">Security &amp; Gatepass App</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Empowers yard security to scan digital QR gatepasses, record odometer readings, verify container seal integrity, and log gate entry/exit timestamps instantly.
                    </p>
                    <ul className="text-[11px] text-slate-400 space-y-1 pt-1">
                      <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-purple-400" /> QR Code Gate Scanning</li>
                      <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-purple-400" /> Container Seal Verification</li>
                      <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-purple-400" /> Paperless Gate Log</li>
                    </ul>
                  </div>

                  {/* Administrator App */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-purple-400/40 transition-colors space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
                      <Sliders className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-white">Admin &amp; Supervisor App</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Executive dashboard for logistics directors and dispatch supervisors to monitor fleet health, receive emergency panic SOS triggers, and manage route exceptions on mobile.
                    </p>
                    <ul className="text-[11px] text-slate-400 space-y-1 pt-1">
                      <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-purple-400" /> Live Exception Feeds</li>
                      <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-purple-400" /> Panic SOS Emergency Alerts</li>
                      <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-purple-400" /> Real-time Fleet Replay</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* ─────────────────────────────────────────────────────────
                  8 & 9. TRIP MANAGEMENT + SAP INTEGRATION
                  ───────────────────────────────────────────────────────── */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* 8. Trip Management & Safe to Load */}
                <div className="bg-slate-900/85 border border-slate-700/80 p-6 sm:p-8 rounded-3xl shadow-2xl backdrop-blur-xl hover:border-blue-400/50 transition-all duration-300 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-400/30">
                        <Workflow className="w-3.5 h-3.5 text-blue-400" />
                        Pillar 08 • Operations Lifecycle
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                      Trip Management, Load Allocation &amp; Safe to Load (STL)
                    </h3>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Manage trips from automatic dispatch creation to delivery sign-off. Incorporates pre-dispatch Safe to Load (STL) checklists to inspect vehicle fitness, tyre conditions, and driver sobriety before wheels roll.
                    </p>

                    <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-md my-3 group">
                      <Image
                        src="/solution/logistics/safe-to-load-dashboard.png"
                        alt="Safe to Load STL Dashboard and Trip Allocation Management"
                        fill
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 500px"
                      />
                    </div>

                    <div className="space-y-2 pt-1">
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                        <span>Automated invoice-to-truck load balancing by weight &amp; cubic volume</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                        <span>Safe to Load (STL) digital inspection checklist verification</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                        <span>Contractor-wise trip performance, SLA adherence, and transit billing</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 9. SAP Integration */}
                <div className="bg-slate-900/85 border border-slate-700/80 p-6 sm:p-8 rounded-3xl shadow-2xl backdrop-blur-xl hover:border-indigo-400/50 transition-all duration-300 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-400/30">
                        <Database className="w-3.5 h-3.5 text-indigo-400" />
                        Pillar 09 • Enterprise Connectivity
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                      Bi-Directional SAP &amp; Enterprise ERP Integration
                    </h3>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Sensel seamlessly bridges plant-floor ERP transactions with physical transportation. Sales orders, billing documents, and consignment manifests generated in SAP flow automatically into Sensel dispatch, returning live vehicle coordinates and POD confirmation without manual entry.
                    </p>

                    <div className="space-y-3 pt-2">
                      <div className="bg-white/5 border border-white/5 rounded-xl p-3.5">
                        <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs mb-1">
                          <Share2 className="w-3.5 h-3.5" />
                          <span>Outbound Consignment Auto-Sync</span>
                        </div>
                        <p className="text-[11px] text-slate-300">Invoices and delivery orders in SAP automatically create vehicle allocations and digital gatepasses in Sensel LogiFlow.</p>
                      </div>

                      <div className="bg-white/5 border border-white/5 rounded-xl p-3.5">
                        <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs mb-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Live In-Transit Status Sync to SAP</span>
                        </div>
                        <p className="text-[11px] text-slate-300">Vehicle location milestones, checkpoint crossings, and dynamic ETA updates write back to SAP sales documents in real time.</p>
                      </div>

                      <div className="bg-white/5 border border-white/5 rounded-xl p-3.5">
                        <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs mb-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Electronic Proof of Delivery (ePOD)</span>
                        </div>
                        <p className="text-[11px] text-slate-300">OTP-validated consignee delivery timestamps and exception notes update SAP customer accounts immediately to accelerate billing cycles.</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* ─────────────────────────────────────────────────────────
                  10 & 11. DRIVER MANAGEMENT + VEHICLE SERVICE & RENEWALS
                  ───────────────────────────────────────────────────────── */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* 10. Driver Management (DVM) */}
                <div className="bg-slate-900/85 border border-slate-700/80 p-6 sm:p-8 rounded-3xl shadow-2xl backdrop-blur-xl hover:border-emerald-400/50 transition-all duration-300 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                        <Users className="w-3.5 h-3.5 text-emerald-400" />
                        Pillar 10 • Workforce Governance
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                      Driver Management &amp; Profile Verification (DVM)
                    </h3>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Centralize driver KYC, license validations, emergency contacts, and historical trip assignments in a unified Driver and Vehicle Management (DVM) repository.
                    </p>

                    <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-md my-3 group">
                      <Image
                        src="/solution/logistics/vehicle-driver-maintenance.png"
                        alt="Driver and Vehicle Management DVM Dashboard"
                        fill
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 500px"
                      />
                    </div>

                    <div className="space-y-2 pt-1">
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Driver licensing expiry alerts and commercial endorsement checks</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>RFID driver authentication to prevent uncertified vehicle operation</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>Continuous driver violation records and safety incident tracking</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 11. Vehicle Service & Renewals Management */}
                <div className="bg-slate-900/85 border border-slate-700/80 p-6 sm:p-8 rounded-3xl shadow-2xl backdrop-blur-xl hover:border-amber-400/50 transition-all duration-300 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30">
                        <CalendarCheck className="w-3.5 h-3.5 text-amber-400" />
                        Pillar 11 • Asset Lifecycle &amp; Compliance
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                      Vehicle Service &amp; Document Renewals Management
                    </h3>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Prevent vehicle impounding, regulatory fines, and unexpected breakdown costs with automated maintenance scheduling and statutory document expiry reminders.
                    </p>

                    <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-md my-3 group">
                      <Image
                        src="/solution/logistics/service-renewal-reminders.png"
                        alt="Service and Renewal Reminder Panel in Sensel Fleet-Smart"
                        fill
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 500px"
                      />
                    </div>

                    <div className="space-y-2 pt-1">
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>Odometer &amp; engine-hour based preventive maintenance triggers</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>Automated renewal alerts for Insurance, Fitness, Permits &amp; PUC</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>Audit-ready compliance records for enterprise fleet inspections</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* ─────────────────────────────────────────────────────────
                  ENTERPRISE INFRASTRUCTURE & DUAL-SERVER REDUNDANCY
                  ───────────────────────────────────────────────────────── */}
              <div className="rounded-3xl border border-primary/30 bg-gradient-to-r from-primary/10 via-slate-900/90 to-primary/5 p-6 sm:p-8 lg:p-10 backdrop-blur-2xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/40">
                      <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                      Carrier-Grade Infrastructure
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                      Dual-Host Cloud Server Redundancy &amp; Second-by-Second Data Logging
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Logistics operations never sleep. Sensel runs on proprietary Dual-Host server architecture: all telemetry and trip data are simultaneously replicated across two geographically independent data centers. In the event of network disruption or server failover, operations transition instantly without data loss or tracking blackouts.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-2 text-xs text-slate-300">
                      <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-primary" /> 99.99% Guaranteed Cloud Uptime</span>
                      <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-primary" /> AIS-140 &amp; IVMS Compliant Hardware</span>
                      <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-primary" /> Bank-Grade SSL &amp; Role-Based Security</span>
                    </div>
                  </div>

                  <div className="lg:col-span-4 flex justify-center">
                    <div className="relative aspect-square w-48 sm:w-56 rounded-2xl overflow-hidden border border-white/10 bg-slate-950 shadow-2xl p-4 flex flex-col items-center justify-center text-center">
                      <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary mb-3">
                        <Activity className="w-7 h-7 animate-pulse" />
                      </div>
                      <p className="text-2xl font-black text-white">24/7/365</p>
                      <p className="text-xs text-slate-400 mt-1">Dual-Host Redundancy</p>
                      <span className="mt-3 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                        Zero Downtime Architecture
                      </span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════
          CONSTRUCTION DEDICATED 3 CORE SOLUTIONS SPOTLIGHT
          (A. Wired Vehicle Telematics, B. Fuel Monitoring, C. Work Hour Monitoring)
          ═══════════════════════════════════════════════════════════════ */}
      {data.slug === "construction" && (
        <section className="py-16 sm:py-24 bg-[#070b14] border-b border-slate-800 relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="max-w-3xl mx-auto text-center space-y-3 mb-14 sm:mb-16">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/15 text-primary border border-primary/30">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                Comprehensive Solutions Suite
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Complete Construction Telematics &amp; Machine Intelligence
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
                A unified ecosystem purpose-built for heavy contractors, infrastructure builders, and equipment rental providers.
              </p>
            </div>

            {/* 3 Pillar Bento Grid */}
            <div className="space-y-8 lg:space-y-10">
              
              {/* Solution A: Wired Vehicle Telematics */}
              <div className="bg-slate-900/85 border border-slate-700/80 p-6 sm:p-8 lg:p-10 rounded-3xl shadow-2xl backdrop-blur-xl hover:border-primary/50 transition-all duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  <div className="lg:col-span-5">
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-2xl group">
                      <Image
                        src="/solution/image21.png"
                        alt="Wired Vehicle Telematics for Construction Trucks and Equipment"
                        fill
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 500px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 right-3 bg-black/70 backdrop-blur-md border border-white/10 rounded-xl p-2.5">
                        <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider block">Solution A</span>
                        <p className="text-xs font-bold text-white">Wired Fleet Telematics (VTX 10 C)</p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                        <Truck className="w-3.5 h-3.5 text-cyan-400" />
                        Fleet Visibility &amp; Safety
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                      Wired Vehicle Telematics &amp; Fleet Logistics
                    </h3>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Equip road tippers, transit mixers, dumpers, and support commercial fleets with high-frequency wired telematics engineered for rugged infrastructure sites.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Real-Time Vehicle Tracking</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Live GPS location and full fleet visibility across remote project sites.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Route &amp; Geofence Monitoring</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Corridor alerts, unauthorized route deviation flags, and automated dump zone logs.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Vehicle Utilization &amp; Movement</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Movement analytics, haul cycle trips, and active travel vs. queue wait times.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Driving Behavior &amp; Scorecards</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Harsh acceleration, overspeeding alerts, sudden braking, and operator safety scores.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3 sm:col-span-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Fleet Activity Reports &amp; Improved Coordination</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Executive shift logs, historical trip replays, and automated dispatcher reports to boost fleet productivity.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Solution B: Fuel Monitoring */}
              <div className="bg-slate-900/85 border border-slate-700/80 p-6 sm:p-8 lg:p-10 rounded-3xl shadow-2xl backdrop-blur-xl hover:border-amber-400/50 transition-all duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  <div className="lg:col-span-7 space-y-4 order-2 lg:order-1">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-400/30">
                        <Fuel className="w-3.5 h-3.5 text-amber-400" />
                        Anti-Theft &amp; OPEX Control
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                      High-Precision Fuel Monitoring &amp; Anti-Siphoning
                    </h3>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Fuel accounts for over 40% of construction fleet operating expenses. Sensel delivers digital sensor integration that eliminates diesel theft and optimizes consumption.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Real-Time Fuel Level Tracking</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Millimeter-level capacitive fuel probes providing continuous tank volume data.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Fuel Consumption Analysis</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Correlate fuel consumed with actual distance travelled, working hours, and workload.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Fuel Theft &amp; Abnormal Drop Alerts</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Instant sirens and SMS/app notifications upon unauthorized fuel siphoning while parked or running.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Fuel Filling &amp; Draining Reports</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Exact volume, location timestamp, and initial/final levels for every diesel refueling event.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3 sm:col-span-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Equipment-Wise Fuel Utilization &amp; Cost Reduction</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Benchmarking fuel burn per hour across excavators, loaders, gensets, and tippers to curb operating costs.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 order-1 lg:order-2">
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-2xl group">
                      <Image
                        src="/solution/image23.png"
                        alt="Fuel Monitoring and Telematics Analytics for Construction Fleets"
                        fill
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 500px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 right-3 bg-black/70 backdrop-blur-md border border-white/10 rounded-xl p-2.5">
                        <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider block">Solution B</span>
                        <p className="text-xs font-bold text-white">Digital Fuel Intelligence &amp; Siphon Protection</p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Solution C: Work Hour Monitoring */}
              <div className="bg-slate-900/85 border border-slate-700/80 p-6 sm:p-8 lg:p-10 rounded-3xl shadow-2xl backdrop-blur-xl hover:border-emerald-400/50 transition-all duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  <div className="lg:col-span-5">
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-2xl group">
                      <Image
                        src="/solution/image22.png"
                        alt="Machine Work Hour Monitoring for Construction Equipment"
                        fill
                        unoptimized
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 500px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 right-3 bg-black/70 backdrop-blur-md border border-white/10 rounded-xl p-2.5">
                        <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block">Solution C</span>
                        <p className="text-xs font-bold text-white">Work Hour Monitoring (AST3Rc)</p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                        <Timer className="w-3.5 h-3.5 text-emerald-400" />
                        Zero-Wiring Equipment Oversight
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                      Engine Running Hour &amp; Machine Utilization
                    </h3>

                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Powered by 3-axis solid-state vibration sensing and a 5200 mAh rechargeable battery, AST3Rc monitors machine runtime without touching vehicle electrical systems or voiding OEM warranties.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Engine Running Hour Monitoring</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Automated engine ON/OFF runtime logging via high-sensitivity vibration detection.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Actual Operating Hours vs. Idling</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Distinguish between true productive machine duty cycles and excessive engine idling.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Engine OFF Time &amp; Site Analysis</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Track prolonged downtime, unapproved halts, and night-time machinery shutoff patterns.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Equipment Utilization Reports</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Shift-wise and machine-wise utilization analytics to balance site equipment allocation.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5 bg-white/5 border border-white/5 rounded-xl p-3 sm:col-span-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-white">Identification of Underutilized Machinery &amp; Better Maintenance</p>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">Redeploy dormant assets across project sites and automate preventive lubrication and maintenance planning based on true operational hours.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>

          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════
          OPERATIONAL USE CASES (4 BENTO CARDS)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#070b14] border-b border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Operational Workflows</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Key Use Cases in {data.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Purpose-built telematics features delivering verified return on investment across operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.useCases.map((uc, i) => {
              const Icon = uc.icon;
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/[0.08] hover:border-primary/40 transition-all duration-300 flex items-start gap-4"
                >
                  <div className="h-10 w-10 shrink-0 rounded-xl bg-primary/20 text-primary flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white mb-1.5">{uc.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">{uc.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          RECOMMENDED HARDWARE SPOTLIGHT
          ═══════════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#090d16] border-b border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="rounded-3xl border border-white/15 bg-gradient-to-b from-white/10 via-white/5 to-white/5 p-6 sm:p-10 lg:p-12 shadow-2xl backdrop-blur-2xl relative overflow-hidden">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left: Device Image & Quick Badges */}
              <div className="lg:col-span-5 text-center">
                <div className="relative mx-auto max-w-[260px] sm:max-w-[300px] aspect-square rounded-2xl bg-white/95 p-6 shadow-inner flex items-center justify-center group">
                  <Image
                    src={data.pairedHardware.image}
                    alt={data.pairedHardware.name}
                    width={220}
                    height={220}
                    className="object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 bg-black/70 text-white text-[10px] font-mono px-2 py-0.5 rounded-md">
                    {data.pairedHardware.model}
                  </span>
                </div>
              </div>

              {/* Right: Hardware Information & Spec Grid */}
              <div className="lg:col-span-7 space-y-5">
                
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-primary">Recommended Hardware for {data.title}</span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    {data.pairedHardware.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
                    {data.pairedHardware.tagline}
                  </p>
                </div>

                {/* Specs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-1">
                  {data.pairedHardware.specs.map((sp, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/8">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{sp.label}</p>
                      <p className="text-xs font-semibold text-slate-200 mt-0.5">{sp.value}</p>
                    </div>
                  ))}
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={data.pairedHardware.datasheetUrl}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold bg-primary text-white hover:bg-primary/90 h-10 px-5 transition-all shadow-md shadow-primary/20"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Datasheet (PDF)</span>
                  </a>

                  <Link
                    href={data.pairedHardware.productHref}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl text-xs sm:text-sm font-bold border border-white/20 bg-white/5 hover:bg-white/10 text-white h-10 px-4 transition-colors"
                  >
                    <span>View Product Details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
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
      <section className="py-14 sm:py-20 bg-[#070b14] border-b border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          
          <div className="text-center space-y-3 mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Technical FAQ</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Frequently Asked Questions: {data.title}
            </h2>
          </div>

          <div className="space-y-3">
            {data.faqs.map((faq, idx) => {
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
                    <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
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
      <section className="py-14 sm:py-20 bg-[#090d16] border-b border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center space-y-2 mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Explore Across Sectors</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Other Industries Transformed by Sensel
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {otherIndustriesList.map((item) => {
              const Icon = item.icon;
              const isCurrent = item.slug === data.slug;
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
        
        {/* Glow backdrop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-primary/20 rounded-full blur-[140px] pointer-events-none -z-10" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto rounded-3xl border border-white/15 bg-gradient-to-b from-white/10 via-white/5 to-white/5 p-8 sm:p-12 text-center backdrop-blur-2xl shadow-2xl relative">
            
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-400 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Tailored Engineering &amp; Field Trials
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Ready to Upgrade Telematics for {data.title}?
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto mt-3 mb-8 leading-relaxed">
              Consult with Sensel’s senior IoT solutions team to configure certified hardware, sensor integrations, and cloud dashboards tailored to your exact operational requirements.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openDemoModal(`${data.title} Consultation`)}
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
