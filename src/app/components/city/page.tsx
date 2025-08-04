"use client";
import { Metadata } from "next";
import Image from "next/image";
import React from "react";
export type Citys = {
  name: string;
  imageUrl: string;
  description?: string; // Optional description for the city
};

type Props = {
  cities: Citys[];
};


export function City({ cities }: Props) {
  return (
    <section className="px-6">
      <h1 className="text-3xl font-bold mb-6">ស្វែងរកយើងនៅតំបន់របស់អ្នក</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {cities.map((city,index) => (
          <div key={city.name} className="relative">
            <a key={index} href={`/${city.name}`.replace(/\s+/g, '-').toLowerCase()}>
              <Image
                
                src={city.imageUrl}
                alt={city.name}
                width={300}
                height={200}
                className="w-full h-auto rounded-lg hover:scale-105 transition-transform duration-300 object-cover"
              />
              <div className="absolute inset-x-10 bottom-4 text-center pt-1 font-bold h-10 border border-white shadow-xl text-lg rounded-2xl bg-white">
                {city.name}
              </div>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
