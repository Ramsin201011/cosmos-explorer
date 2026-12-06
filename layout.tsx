import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Cosmos Explorer", description: "Interactive 3D solar system explorer" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl"><body>{children}</body></html>;
}