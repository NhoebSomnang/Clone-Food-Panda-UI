import Footer from "@/app/components/footer/page";
import { Card, Divider } from "antd";
import Meta from "antd/es/card/Meta";
import Image from "next/image";

interface Foods {
  storeName: string;
  name: string;
  imageUrl: string;
  description?: string;
  discount?: string;
  discountMember?: string;
  url?: string;
}

const foods: Foods[] = [
  { storeName: "Japen Company", description: "Soab Hot Pot", imageUrl: "/image/chefkitchen.png", name: "The capital foods of Cambodia, known for its rich history and vibrant culture.", discount: "10% off on first order", discountMember: "15% off for members",url: "/brunch" },
  { storeName: "Japen Company", description: "Sea food", imageUrl: "/image/chefkitchen.png", name: "The capital foods of Cambodia, known for its rich history and vibrant culture.", discount: "10% off on first order", discountMember: "15% off for membership in month" },
  { storeName: "Japen Company", description: "Dessert", imageUrl: "/image/chefkitchen.png", name: "The capital foods of Cambodia, known for its rich history and vibrant culture.", discount: "10% off on first order", discountMember: "15% off for members" },
  { storeName: "Japen Company", description: "Hot pot", imageUrl: "/image/chefkitchen.png", name: "The capital foods of Cambodia, known for its rich history and vibrant culture.", discount: "10% off on first order", discountMember: "15% off for members" },
  { storeName: "Japen Company", description: "Cake and Bekery", imageUrl: "/image/chefkitchen.png", name: "The capital foods of Cambodia, known for its rich history and vibrant culture.", discount: "10% off on first order", },
  { storeName: "Japen Company", description: "Tea and Coffee", imageUrl: "/image/chefkitchen.png", name: "The capital foods of Cambodia, known for its rich history and vibrant culture.", discount: "10% off on first order", discountMember: "15% off for members" },
  { storeName: "Japen Company", description: "Soap", imageUrl: "/image/chefkitchen.png", name: "The capital foods of Cambodia, known for its rich history and vibrant culture.", discount: "10% off on first order", discountMember: "15% off for members" },
  { storeName: "Japen Company", description: "Instead Noudle", imageUrl: "/image/chefkitchen.png", name: "The capital foods of Cambodia, known for its rich history and vibrant culture.", discount: "10% off on first order", discountMember: "15% off for members" },
  { storeName: "Japen Company", description: "Friute", imageUrl: "/image/chefkitchen.png", name: "The capital foods of Cambodia, known for its rich history and vibrant culture.", discount: "10% off on first order", discountMember: "15% off for members" },
  { storeName: "Japen Company", description: "Fried Checken", imageUrl: "/image/chefkitchen.png", name: "The capital foods of Cambodia, known for its rich history and vibrant culture.", discount: "10% off on first order", discountMember: "15% off for members" },
];
export const metadata = {
  title: `${foods[0].name}`
}
export default function CityPage() {
  return (
    <>
    <div>
      <div className="px-12 pt-20 pb-4">
                <h1 className="font-bold text-3xl">ភោជនីយដ្ឋានទាំងអស់</h1>
      </div>
      <div className="grid grid-cols-3 gap-6 p-16 pt-10 md:grid-cols-2 sm:grid-cols-1 lg:grid-cols-3 ">
        {foods.map((foods, index) => (
           <a key={index} href={`/${foods.storeName} /${foods.url}`.replace(/\s+/g, '-').toLowerCase()}>
          <Card hoverable className="relative" cover={<Image src={foods.imageUrl} alt={foods.name} width={300} height={200} className="w-full h-auto hover:scale-101 transition-transform duration-300"/>}>
            <h1 className="absolute top-4 text-white w-auto bg-gray-500 rounded-xl px-2 font-semibold ">{foods.discount}</h1>
            <h1 className="absolute top-11 text-white w-auto bg-gray-500 rounded-xl px-2 font-semibold ">{foods.discountMember}</h1>
            <Meta className="font-bold" title={foods.storeName} description={foods.description || "No description available"} />
          </Card>
          </a>
        ))}
        
      </div>
      <Divider className="my-8 border-t border-gray-300" />
      <Footer/>
      </div>
    </>
  )
}