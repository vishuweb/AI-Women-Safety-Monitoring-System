import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Aegis Shield | AI-Powered Women Safety System",
  description: "Real-time AI-based monitoring and immediate response safety system for women.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${plusJakarta.variable} font-sans antialiased bg-[#090a0f] text-gray-100 min-h-screen selection:bg-rose-500 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
