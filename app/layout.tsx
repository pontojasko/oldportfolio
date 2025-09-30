
import type {Metadata} from "next";
import { Libertinus_Serif} from "next/font/google";
import "./globals.css";
import { motion } from "motion/react"



const LibertinusSerif = Libertinus_Serif({
    variable: "--font-LibertinusSerif",
    weight: "400",
    subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "jasko",
  description: "jaskoooooooooo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (

    <html lang="pt-br">
      <body
        className={`${LibertinusSerif.variable} antialiased`}>

        {children}
      </body>
    </html>
  );
}
