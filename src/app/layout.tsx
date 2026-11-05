import type { Metadata } from "next";
import Script from "next/script";
import { MotionRuntime } from "@/components/MotionRuntime";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Venture Predator — pitch screening that pushes back",
    template: "%s · Venture Predator",
  },
  description:
    "Founders face a four-round AI interrogation on unit economics, moat, retention and conviction. Startups that score 80 or higher appear on a live investor radar.",
};

// Runs before first paint. Elements marked data-motion stay hidden only while this flag is set,
// and the flag is removed if the reveal script never loads, so content can never stay invisible.
const MOTION_BOOT = `(function(){var d=document.documentElement;d.setAttribute('data-motion-ready','');setTimeout(function(){if(!window.__webscaleFadeMotion){d.removeAttribute('data-motion-ready');}},3000);})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <MotionRuntime />
        <Script src="/js/motion.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
