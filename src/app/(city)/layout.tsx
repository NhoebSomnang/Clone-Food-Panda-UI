import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Center, { Logo } from "../components/center/page";
import { City } from "../components/city/page";
import Footer from "../components/footer/page";
import TitleFooter from "../components/titlefooter/page";
import { Globe, LocationEdit, ShoppingCart, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
export interface Citys {
  name: string;
  imageUrl: string;
  description?: string;
}

const cities: Citys[] = [
  { name: "Phnom Penh", imageUrl: "/image/chefkitchen.png", description: "The capital city of Cambodia, known for its rich history and vibrant culture." },
  { name: "Siem Reap", imageUrl: "/image/chefkitchen.png" },
  { name: "Battambang", imageUrl: "/image/chefkitchen.png" },
  { name: "Sihanoukville", imageUrl: "/image/chefkitchen.png" },
  { name: "Kampot", imageUrl: "/image/chefkitchen.png" },
  { name: "Kep", imageUrl: "/image/chefkitchen.png" },
  { name: "Takeo", imageUrl: "/image/chefkitchen.png" },
  { name: "Kandal", imageUrl: "/image/chefkitchen.png" },
  { name: "Kompong Thom", imageUrl: "/image/chefkitchen.png" },
  { name: "Kampong Speu", imageUrl: "/image/chefkitchen.png" },
];
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const logos: Logo[]=[
  { imageUrl: "/image/appleLogo.png" },
  { imageUrl: "/image/appleLogo.png" },
  { imageUrl: "/image/appleLogo.png" },
  
];
export default async function CityLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) 
{
  // await new Promise(resolve => setTimeout(resolve, 9000)); // Simulate a delay
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="w-full h-[60px] border-b border-gray-200 shadow-sm bg-white fixed top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Image src="/favicon.ico" alt="Foodpanda Logo" width={30} height={30} />
                    <Link href="/"><div className="text-pink-600 font-semibold text-xl cursor-pointer">foodpanda</div></Link>
                    <div className=" flex items-center justify-center pl-96 underline font-bold cursor-pointer"><LocationEdit/><a>{cities[0].name}</a></div>

                  </div>
                  <div className="flex items-center gap-6 text-sm text-gray-800">
                    <div className="flex items-center gap-1 cursor-pointer hover:text-pink-600 font-bold">
                      <User size={18} />
                      <span>NA</span>
                      <span className="text-pink-500">▼</span>
                    </div>
                    <div className="flex items-center gap-1 cursor-pointer hover:text-pink-600 font-bold">
                      <Globe size={18} />
                      <span>KM</span>
                      <span className="text-pink-500">▼</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 cursor-not-allowed font-bold">
                      <ShoppingCart size={18} />
                    </div>
                  </div>
                </div>
              </header>
        {children}
      </body>
    </html>
  );
}