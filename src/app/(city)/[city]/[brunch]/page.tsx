"use client";
import Footer from "@/app/components/footer/page";
import { Button, Card, Divider, Image, } from "antd";
import Search from "antd/es/transfer/search";
import { Link } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";

interface Foods {
    storeName: string;
    name: string;
    imageUrl: string;
    description?: string;
    discount?: string;
    discountMember?: string;
}

const foods: Foods[] = [
    { storeName: "Japen Company", description: "Soab Hot Pot", imageUrl: "/image/chefkitchen.png", name: "The capital foods of Cambodia, known for its rich history and vibrant culture.", discount: "10% off on first order", discountMember: "15% off for members" },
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
interface DiscountValue {
    name: string,
}
const discountValue: DiscountValue[] = [
    { name: "បញ្ចុះតម្លៃ 70% (FPCSBORMEY) បញ្ចុះតម្លៃ​ $5​ មានសុពលភាពសម្រាបផលិតផលទាំងអស។​ ប្រើក្នុងកន្ត្រក។" },
    { name: "បញ្ចុះតម្លៃ 70% (FPCSBORMEY) បញ្ចុះតម្លៃ​ $5​ មានសុពលភាពសម្រាបផលិតផលទាំងអស។​ ប្រើក្នុងកន្ត្រក។" },
    { name: "បញ្ចុះតម្លៃ 70% (FPCSBORMEY) បញ្ចុះតម្លៃ​ $5​ មានសុពលភាពសម្រាបផលិតផលទាំងអស។​ ប្រើក្នុងកន្ត្រក។" }
]
interface SubMenuItem {
    name: string;
    imageUrl: string;
    description: string;
}
interface Menu {
    nameFoods: string;
    subMenu?: SubMenuItem[];
}
const menu: Menu[] = [
    {
        nameFoods: "ពេញនិយម",
        subMenu: [
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" },
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" },
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" },
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" }
        ]
    },
    { 
        nameFoods: "ម្ហូបបែបឆា",
        subMenu: [
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" },
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" },
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" },
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" }
        ]
     },
    { 
        nameFoods: "ឈុតអាហារថ្ងៃត្រង់/ពេលល្ងាច",
        subMenu: [
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" },
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" },
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" },
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" }
        ]

     },
    { 
        nameFoods: "A La Carte",
        subMenu: [
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" },
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" },
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" },
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" }
        ]

     },
    { 
        nameFoods: "Rice",
        subMenu: [
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" },
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" },
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" },
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" }
        ]

     },
    { 
        nameFoods: "បង្អែម",
        subMenu: [
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" },
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" },
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" },
            { name: "Saob hot pot", imageUrl: "/image/chefkitchen.png", description: "Hello" }
        ] 

    },
]
export default function BruchDetail() {
    const params = useParams<{ city: string, brunch: string }>();
    const [activeMenu,setActiveMenu] = useState<number| null>(null)
    const { city, brunch } = params;
    return (
        <>
            <div>
                <div className="px-12 pt-20">
                    <h1 className="font-bold underline underline-offset-8 hover:decoration-4 cursor-pointer">Home <span>{">"} {city} <span>{">"} {brunch}</span></span></h1>
                </div>
                <div className="flex items-center pl-12">
                    <Image
                        width={200}
                        height={200}
                        preview={false}
                        src="/favicon.ico"
                        alt="Description"
                        className="mt-2"
                    />
                    <div className="pl-4">
                        <p className="">{foods[3].description}</p>
                        <p className="text-black font-semibold text-2xl pt-4">អ្នកមកពី៖ ទីកន្លែងប្រកបអាជីវកម្ម</p>
                        <div className="flex items-center">
                            <span className="text-lg font-semibold pt-4 text-gray-400">ដឹកជូនមិនគិតថ្លៃសម្រាបការកម្មងដំបូង</span>
                        </div>
                        <div className="pt-6">
                            <Button className="">មើលការវាយតម្លៃ</Button>
                            <Button className="ml-4">ព៍ត៏មានបន្ថែម</Button>
                        </div>
                    </div>
                    <div className="pl-120 pt-30">
                        <Button size="large" className="mt-4">ដាកចូលទៅចូលចិត្ត</Button>
                    </div>
                </div>
                <Divider className="my-8 border-t border-gray-300" />
                <div className="pl-12 pt-8">
                    <h1 className="text-semibold text-2xl font-semibold">ការបញ្ចុះតម្លៃដែលមាន</h1>
                        <div className="grid grid-cols-4 gap-6 pt-4 md:grid-cols-2 sm:grid-cols-1 lg:grid-cols-4 ">
                            {discountValue.map((discount,index)=>(
                            <div className="border rounded-lg p-4 border-indigo-500 cursor-pointer hover:bg-sky-200">
                                <p className="text-gray-600">{discount.name}</p>
                            </div>
                            ))}                                                  
                        </div>                  
                </div>
                <div className="sticky top-6 bg-white z-40 pt-10  pl-12 flex items-center shadow">
                
                    <div className="w-60">
                    <Search disabled={false}
                    placeholder="ស្វែងរកក្នុងមីនុយ"
                    />
                    </div>
                    <div className="pl-10 py-4 flex gap-x-6 whitespace-nowrap cursor-pointer">
                        {menu.map((menu,index)=>(
                            <p
                                key={index}
                                className={`cursor-pointer ${activeMenu === index ? "underline decoration-4 underline-offset-12 text-pink-600 hover:underline-offset-12" : ""}`}
                                onClick={() => setActiveMenu(index)}
                            >
                                {menu.nameFoods}
                            </p>
                        ))}
                    
                                   
                    </div>        
                 
                </div>
                <div className="relative pl-12 grid grid-cols-3 grid-rows-2 gap-6 pt-6 pr-4">
                    {menu.map((menu,index)=>(
                    <div> 
                        {menu.subMenu && menu.subMenu.length >0  && (

                        <div className="">   
                            {menu.subMenu.map((subMenu,index)=>(
                                <div className="border rounded-md p-4 px-4 my-3">
                                <Image
                                    width={200}
                                    height={200}
                                    key={index} 
                                    preview={false}
                                    src={subMenu.imageUrl} 
                                    alt="image"
                                    />
                                <div className="flex justify-between">    
                                <h1>{subMenu.name}</h1>
                                <h1>{subMenu.description}</h1>
                                <Button type="default" size="large">+</Button>
                                </div>
                                </div>
                            ))}
                        </div>
                        )}
                    </div>
                    ))}
                </div>
                <div className="pt-30"></div>       
                <Footer />
            </div>
        </>
    )
}