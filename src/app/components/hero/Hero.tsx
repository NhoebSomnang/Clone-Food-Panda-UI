"use client";
import Image from "next/image";

export default function Hero() {
  return (
    <div className="relative w-full h-64 ">
      <Image
        src="/image/panda.png"
        alt="Food Delivery"
        width={500}
        height={500}
        priority
        className="absolute bottom-0 right-90 translate-x-1/2 object-cover rounded-lg"
      />
      <Image
        src="/image/pandasmile.png"
        alt="Food Delivery"
        width={450}
        height={400}
        priority
        className="absolute bottom-0 right-58 translate-x-1/2 object-cover rounded-lg"
      />
    </div>
  );
}
