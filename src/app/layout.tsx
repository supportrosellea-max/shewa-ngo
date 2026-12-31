import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "SHEWA FOUNDATION | Together We Serve, Together We Grow", description: "Building stronger communities through compassion, education, healthcare and sustainable development." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
