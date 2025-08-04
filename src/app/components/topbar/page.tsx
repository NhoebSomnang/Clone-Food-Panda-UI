import { Globe, Link, LocationEditIcon, ShoppingCart, User } from "lucide-react";
import Image from "next/image";
import { City } from "../city/page";
export default function TopBar(){
    <>
          <header className="w-full h-[60px] border-b border-gray-200 shadow-sm bg-white fixed top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src="/favicon.ico" alt="Foodpanda Logo" width={30} height={30} />
            <Link href="/"><div className="text-pink-600 font-semibold text-xl cursor-pointer">foodpanda</div></Link>
            <div className="flex justify-center items-center"><LocationEditIcon/> {City.name} </div>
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
    </>
}