import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "T. Armel Fahlevi - Data Analyst Portfolio",
  description: "Professional portfolio of T. Armel Fahlevi, a passionate Data Analyst who transforms data into meaningful insights.",
  keywords: ["Data Analyst", "Portfolio", "Python", "SQL", "Power BI", "Excel"],
  authors: [{ name: "T. Armel Fahlevi" }],
  openGraph: {
    title: "T. Armel Fahlevi - Data Analyst Portfolio",
    description: "Professional portfolio showcasing data analysis projects and skills",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
