"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const STANDALONE_ROUTES = ["/contact-us-android"];

interface SiteChromeProps {
  navbar: ReactNode;
  footer: ReactNode;
  cookieConsent: ReactNode;
  children: ReactNode;
}

export default function SiteChrome({
  navbar,
  footer,
  cookieConsent,
  children,
}: SiteChromeProps) {
  const pathname = usePathname();
  const isStandalone = STANDALONE_ROUTES.includes(pathname);

  return (
    <>
      {!isStandalone && navbar}
      <main className="flex-1">{children}</main>
      {!isStandalone && footer}
      {!isStandalone && cookieConsent}
    </>
  );
}
