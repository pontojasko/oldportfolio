import type { Metadata } from "next";
import { Libertinus_Serif } from "next/font/google";
import "./globals.css";
import { motion } from "motion/react";

const LibertinusSerif = Libertinus_Serif({
  variable: "--font-LibertinusSerif",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "jasko",
  description: "portfolio :)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body className={`${LibertinusSerif.variable} antialiased`}>
        <div className="grain-overlay"></div>
        {children}
        
      </body>
    </html>
  );
}
