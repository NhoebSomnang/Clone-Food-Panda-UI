"use client";

import Image from "next/image";



export default function Partner() {
  return (
    <div>
      <div className=" w-full h-32 bg-white p-12">
        <h1 className="text-3xl font-bold ">អ្នករៀបចំអាហារនិងអីវ៉ាន់ ចំណែកផ្សេងៗទៀតចាំពួកយើងចាត់ចែង</h1>
      </div>
      <div>
        <Image
          src="/image/chefkitchen.png"
          alt="Partner CTA Background"
          width={600}
          height={200}
          className="w-full h-96 object-cover"
        />

      </div>
    <div className="relative bottom-30 right-50 bg-white shadow-lg rounded-lg p-6 max-w-3xl mx-auto md:center">
      <h2 className="text-2xl font-bold">
        ចុះឈ្មោះភោជនីយដ្ឋាននិងហាងទំនិញអ្នកលើ <span className="text-pink-600">foodpanda</span>
      </h2>
      <p className="mt-4 text-gray-700">
        អ្នកចង់ឲ្យអតិថិជនថ្មីជាច្រើននាក់រីករាយក្នុងការកុម្ម៉ង់គ្រឿងទេសនិងអាហារដ៏ឆ្ងាញ់ៗរបស់អ្នកដែរទេ? ​ពួកយើងក៏ចង់ដែរ!
      </p>
      <p className="mt-4 text-gray-700">
        ងាយៗតើ ពួកយើងដាក់បញ្ចូលមុខម្ហូប និងអីវ៉ាន់របស់អ្នកទាំងអស់នៅលើអនឡាញ ជួយអ្នកដំណើរការការកុម្ម៉ង់ ទៅយក និងដឹកទៅជូនអតិថិជនរបស់អ្នក យ៉ាងឆាប់រហ័សទាន់ចិត្ត!
      </p>
      <button className="mt-6 bg-pink-600 hover:bg-pink-700 text-white text-md px-4 py-2 rounded-lg font-medium">
        ចុះឈ្មោះឥឡូវនេះ
      </button>
    </div>
    </div>
  );
}
