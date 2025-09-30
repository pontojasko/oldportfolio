import type {Metadata} from "next";
import { Libertinus_Serif} from "next/font/google";
import "../globals.css";



const LibertinusSerif = Libertinus_Serif({
    variable: "--font-LibertinusSerif",
    weight: "400",
    subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "jasko",
  description: "jaskoooooooooo",
};

export default function MaisLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (

        <main>
            {
         }

            {children}
        </main>
    );
}