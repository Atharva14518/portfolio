import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
const sans = localFont({
  src: "../node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2",
  variable: "--sans",
});
const mono = localFont({
  src: "../node_modules/@fontsource/space-mono/files/space-mono-latin-400-normal.woff2",
  variable: "--mono",
});
export const metadata: Metadata = {
  title: "Atharv Bacchewar",
  icons: { icon: "/authatharv-crt.svg" },
  description: "An interactive portfolio desktop.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable + " " + mono.variable}>
      <body>{children}</body>
    </html>
  );
}
