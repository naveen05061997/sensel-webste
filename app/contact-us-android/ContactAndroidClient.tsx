"use client";

import { useState } from "react";
import { Phone, Mail, Globe, MapPin, Copy, Check } from "lucide-react";

interface ContactItem {
  id: string;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  icon: typeof Phone;
  iconBg: string;
  iconColor: string;
}

const CONTACT_ITEMS: ContactItem[] = [
  {
    id: "phone",
    label: "Phone",
    value: "08047189416",
    //href: "tel:08047189416",
    icon: Phone,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    id: "email",
    label: "Email",
    value: "asg-support@sensel.in",
    //href: "mailto:asg-support@sensel.in",
    icon: Mail,
    iconBg: "bg-rose-50",
    iconColor: "text-rose-500",
  },
  {
    id: "website",
    label: "Website",
    value: "https://www.sensel.in/",
    //href: "https://www.sensel.in/",
    external: true,
    icon: Globe,
    iconBg: "bg-teal-50",
    iconColor: "text-teal-600",
  },
  {
    id: "address",
    label: "Office Address",
    value:
      "Ground Floor, IndiQube Omega, Maruthi Emerald Graphite India Main Rd, ITPL Main Rd, BEML Layout, Brookefield, Bengaluru, Karnataka 560037",
    //href: "https://maps.google.com/?q=IndiQube+Omega,+Brookefield,+Bengaluru,+Karnataka+560037",
    external: true,
    icon: MapPin,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-500",
  },
];

export default function ContactAndroidClient() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // Fallback for restricted WebViews
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        setCopiedId(id);
        setTimeout(() => {
          setCopiedId((prev) => (prev === id ? null : prev));
        }, 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <div className="min-h-screen bg-white sm:bg-slate-50/70 py-0 sm:py-8 px-0 sm:px-6 flex flex-col items-center justify-start">
      <div className="w-full max-w-md bg-white sm:rounded-3xl sm:shadow-[0_12px_40px_rgba(15,23,42,0.08)] sm:border sm:border-slate-200/80 overflow-hidden">
        {/* Top Blue Accent Bar */}
        <div className="h-2 w-full bg-gradient-to-r from-blue-500 via-sky-500 to-blue-600" />

        <div className="px-6 py-8 sm:px-8 sm:py-9">
          {/* Logo & Heading */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-5">
              <img
                src="/logo.png"
                alt="Sensel Telematics"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </div>

            <h1 className="text-2xl sm:text-[28px] font-extrabold text-[#162259] tracking-tight leading-tight">
              Get In Touch
            </h1>
            <p className="text-sm sm:text-[15px] font-semibold text-slate-800 mt-1.5">
              Sensel Telematics Pvt Ltd
            </p>
          </div>

          {/* Contact Cards Stack */}
          <div className="space-y-4">
            {CONTACT_ITEMS.map((item) => {
              const Icon = item.icon;
              const isCopied = copiedId === item.id;

              return (
                <div
                  key={item.id}
                  className="group rounded-2xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.05)] hover:shadow-[0_6px_20px_rgba(15,23,42,0.08)] hover:border-slate-200 transition-all p-4 sm:p-4.5 flex items-start gap-3.5"
                >
                  {/* Circular Pastel Icon */}
                  <div
                    className={`w-11 h-11 rounded-full ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0 mt-0.5`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Label + Value */}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-slate-400 mb-0.5">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="text-sm font-semibold text-slate-900 hover:text-primary transition-colors break-words leading-snug block"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-slate-900 break-words leading-snug">
                        {item.value}
                      </p>
                    )}
                  </div>

                  {/* Copy Button */}
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.value)}
                    aria-label={`Copy ${item.label}`}
                    title={isCopied ? "Copied!" : `Copy ${item.label}`}
                    className={`p-2 rounded-lg transition-colors shrink-0 cursor-pointer ${
                      isCopied
                        ? "bg-emerald-50 text-emerald-600"
                        : "text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {isCopied ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Quote / Mission Statement Card */}
          <div className="mt-6 rounded-2xl bg-slate-50/90 border border-slate-100 px-6 py-7 text-center">
            <div
              className="text-4xl font-serif leading-none text-slate-400 select-none mb-2"
              aria-hidden="true"
            >
              &rdquo;
            </div>
            <p className="text-[13px] sm:text-sm italic text-slate-600 leading-relaxed">
              Building and deploying reliable, safe and feature rich products
              and services of highest standards Focus on superior performance to
              ensure a great return on investment to the customer Excellence in
              customer service.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
