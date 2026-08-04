import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "OrbitCRM | The Ultimate 360° CRM Platform",
  description: "Manage your entire sales and operations workflow with OrbitCRM. Featuring Lead Management, HRMS, Invoicing, and seamless integrations.",
  openGraph: {
    title: "OrbitCRM | The Ultimate 360° CRM Platform",
    description: "Manage your entire sales and operations workflow with OrbitCRM.",
    url: "https://orbitcrm.vercel.app",
    siteName: "OrbitCRM",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OrbitCRM | The Ultimate 360° CRM Platform",
    description: "Manage your entire sales and operations workflow with OrbitCRM.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} dark scroll-smooth`}>
      <body className="font-sans min-h-screen bg-background text-foreground flex flex-col">
        {children}
      </body>
    </html>
  );
}
