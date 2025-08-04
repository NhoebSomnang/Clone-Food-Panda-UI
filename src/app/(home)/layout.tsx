import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import { Globe, LocateFixed, ShoppingCart, User } from "lucide-react";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import React from "react";
import Center, { Logo } from "../components/center/page";
import Hero from "../components/hero/Hero";
import Partner from "../components/partner/page";
import { City } from "../components/city/page";
import TitleFooter from "../components/titlefooter/page";
import Footer from "../components/footer/page";
interface Citys {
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
const logos: Logo[]=[
  { imageUrl: "/image/appleLogo.png" },
  { imageUrl: "/image/appleLogo.png" },
  { imageUrl: "/image/appleLogo.png" },
  
];

export const metadata: Metadata = {
  title: "Food Panda | កម្មវិធីបញ្ជាទិញម្ហូបអាហារ",
  metadataBase: new URL("https://foodpanda.com"),
  keywords: ["food", "panda", "delivery", "nextjs"],
  authors: [{ name: "Food Panda Team", url: "https://foodpanda.com" }],
  creator: "Food Panda Team",
  description: "Food Panda is a food delivery application that allows users to order food from their favorite restaurants.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
            <span className="text-pink-600 font-semibold text-xl">foodpanda</span>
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
      <div>
        {children}
      </div>
      <main className="pt-40 pb-20 bg-gray-100 min-h-screen">
        <section className="bg-gray-100 py-20">
          <div className="max-w-7xl mx-auto px-4">
            <h1 className="text-4xl font-semibold mb-6">
              ដឹកជញ្ជូនអាហារ និងគ្រឿងទេសដែលអ្នក<br />ចូលចិត្ត
            </h1>

            <div className="flex items-center bg-white rounded-xl shadow-md p-2 gap-2 w-full max-w-2xl">
              <input
                type="text"
                placeholder="បញ្ចូលអាសយដ្ឋាន ឬទីតាំងដើម្បីរកមើលអាហារ។"
                className="flex-grow px-4 py-2 rounded-lg border border-gray-200 focus:outline-none text-sm text-gray-700"
              />
              <button type="button" className="flex items-center gap-1 px-3 py-2 rounded-lg border border-gray-200 text-pink-600 hover:bg-pink-50 text-sm">
                <LocateFixed size={16} /> Locate me
              </button>
              <button type="submit" className="bg-pink-600 hover:bg-pink-700 text-white text-sm px-4 py-2 rounded-lg font-medium whitespace-nowrap">
                ស្វែងរកអាហារ
              </button>
            </div>
          </div>
        </section>

        <Hero />
        <Partner />
        <City cities={cities} />
        <Center logos={logos} />
        <TitleFooter/>
        <Footer/>
      </main>  
      </body>
    </html>
  );
}
