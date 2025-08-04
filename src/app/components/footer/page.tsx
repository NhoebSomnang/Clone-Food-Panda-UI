import { Divider } from "antd";
import { FacebookIcon, InstagramIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
interface TopFoods{
     name: string;
}
const topFoods: TopFoods[] = [
    { name: "ម្ហូបអាមេរិក" },
    { name: "ម្ហូបអាសុី" },
    { name: "ភេសជ្ជៈ" },
    { name: "បឺហ្គឺ" },
    { name: "នំ" },
    { name: "ម្ហូបចិន" },
    { name: "បង្អែម" },
    { name: "ម្ហូបអឺរ៉ុប" },
    { name: "ម្ហូបលឿនៗ" },
    { name: "ម្ហូបហ្វីលីពីន" },
    { name: "ម្ហូបបារាំង" },
    { name: "ម្ហូបបម្លែង" },
    { name: "ម្ហូបអាល្លឺម៉ង់" },
    { name: "ម្ហូបក្រិក" },
    { name: "ម្ហូបហាឡាល់" },
    { name: "ម្ហូបសុខភាពល្អ" },
    { name: "ម្ហូបឥណ្ឌា" },
    { name: "ម្ហូបអាឥណ្ឌូនេសុី" },
    { name: "ម្ហូបអុីតាលី" },
    { name: "ម្ហូបជប៉ុន" },
    { name: "ម្ហូបកូរ៉េ" },
    { name: "ម្ហូបឡាទីន" },
    { name: "ម្ហូបឡេបាណន់" },
    { name: "ម្ហូបម៉ាឡេសុី" },
    { name: "ម្ហូបមេឌីទែរ៉ាណេ" },
    { name: "ម្ហូបមិកសុីកូ" },
    { name: "ម្ហូបអារ៉ាប់" },
    { name: "ភីហ្សា" },
    { name: "សាំងវិច" },
    { name: "គ្រឿងសមុទ្រ" },
    { name: "ម្ហូបសិង្ហបូរី" },
    { name: "ម្ហូបអាសុីអាគ្នេយ៏" },
    { name: "ម្ហូបអេស្ប៉ាញ" },
    { name: "ស៊ូសុី" },
    { name: "ម្ហូបថៃ" },
    { name: "ម្ហូបទួរគី" },
    { name: "ម្ហូបបួស" },
    { name: "ម្ហូបវៀតណាម" },
    { name: "ម្ហូបលោកខាងលិច" },
    { name: "តែគុជ" }
];
export interface PopularStore {
     name: string;
}
const PopularStore: PopularStore[] = [
    { name: "Phnom Penh" },
    { name: "Siem Reap" },
    { name: "Battambang" },
    { name: "Sihanoukville" },
    { name: "Kampot" },
    { name: "Kep" },
    { name: "Takeo" },
    { name: "Kandal" },
    { name: "Kompong Thom" },
    { name: "Kampong Speu" }
];
export interface CountryBruch{
     name: string;
}
const CountryBruch: CountryBruch[] = [
     { name: "Cambodia" },
     { name: "Thailand" },
     { name: "Vietnam" },
     { name: "Laos" },
     { name: "Myanmar" },
     { name: "Malaysia" },
     { name: "Singapore" },
     { name: "Indonesia" },
     { name: "Philippines" },
     { name: "Brunei" },
     { name: "Timor-Leste" },
     { name: "Japan" },
     { name: "South Korea" },
     { name: "China" },
     { name: "India" },
     { name: "Pakistan" },
     { name: "Bangladesh" },
     { name: "Sri Lanka" },
     { name: "Nepal" },
     { name: "Bhutan" }
];
export interface ContactUs{
     name: string;
}
const ContactUs: ContactUs[] = [
     { name: "Contact Us" },
     { name: "Privacy Policy" },
     { name: "Terms of Service" },
     { name: "Help Center" },
     { name: "Careers" },
     { name: "Press" },
     { name: "Blog" },
     { name: "Affiliates" },
     { name: "Advertise with Us" }
];
export default function Footer(){
     return(
          <footer className="pt-10 pl-14 relative">
               <div>
                    <h1 className="text-xl pb-5 font-bold">Puplular Vendors</h1>
                    <h1 className="text-xl underline hover:underline cursor-pointer ">KFC   |   Dairy Queen   |   Burger King   |   Bayon Bakery   |   Starbucks   |   Big Apple Donuts & Coffee   |   KOI Thé   |   Lotteria   |   Kamu Tea   |   Bonchon   |   Tous Les Jours   |   Krispy Kreme   |   Auntie Anne's   |   ChiCha San Chen 吃茶三千   |   Yellow Cab Pizza   |   Coffee Today   |   Little Sheep Hot Pot   |   An Cha   |   Backyard Cafe (Phnom Penh)   |   ACB Fried Chicken & Dumplings   |   ហិរហិរគ្រឿងសមុទ្រ   |   ហាងបាយ ដេអិន   |   អាយកាហ្វេដូងក្រអូប   |   ហាង ជូនកាហ្វេដូងគុជ (FiyaWin)   |   Go Go Seoul   |   ម៉ាក់លីនម្ជូរក្រឡុក   |   The Alley   |   Num Pang Jruk  </h1>
                    <div className="pt-16 font-bold text-xl">Popular Cuisines Available for Delivery in Phnom Penh So Far</div>
                    <div className="grid grid-cols-4 gap-4 pt-8">
                         {topFoods.map((food, index) => (
                              <Link key={index} href={`/cuisine/${food.name}`} className="text-gray-700 hover:text-pink-600 underline underline-offset-8 hover:decoration-4 font-semibold cursor-pointer">
                                   {food.name}
                              </Link>
                         ))}
                    </div>
                    <div>
                         <h1 className="pt-16 font-bold text-xl">foodpanda Cambodia Available in These Cities</h1>
                         <div className="grid grid-cols-4 gap-4 pt-8">
                              {PopularStore.map((store, index) => (
                                   <Link key={index} href={`/city/${store.name}`} className="text-gray-700 hover:text-pink-600 underline underline-offset-8 hover:decoration-4 font-semibold cursor-pointer">
                                        {store.name}
                                   </Link>
                              ))}
                         </div>
                    </div>
                    <Divider className="my-8 border-t border-gray-300" />
                    <div>
                         <h1 className="font-bold text-xl">Country Branches</h1>
                         <div className="grid grid-cols-4 gap-4 pt-8">
                              {CountryBruch.map((country, index) => (
                                   <Link key={index} href={`/country/${country.name}`} className="text-gray-700 hover:text-pink-600 underline underline-offset-8 hover:decoration-4 font-semibold cursor-pointer">
                                        {country.name.replace(/ /g, "|")}
                                   </Link>
                              ))}
                         </div>
                    </div>
                    <Divider className="my-8 border-t border-gray-300" />
                    <div>
                         <h1 className="font-bold text-xl">Contact Us</h1>
                         <div className="grid grid-cols-4 gap-4 pt-8">
                              {ContactUs.map((contact, index) => (
                                   <Link key={index} href={`/contact/${contact.name}`} className="text-gray-700 hover:text-pink-600 underline underline-offset-8 hover:decoration-4 font-semibold cursor-pointer">
                                        {contact.name}
                                   </Link>
                              ))}
                         </div>
                    </div>
                    <Divider className="my-8 border-t border-gray-300" />
                    <div>
                         <div className="flex items-start justify-between pt-8 text-xl font-bold">
                              <Image src="/favicon.ico" alt="Foodpanda Logo" width={30} height={30}/>
                              <div className="">Foodpanda<span>   |  Delivery Hero</span></div>
                              
                              <InstagramIcon /> 
                              <FacebookIcon/>
                              
                         </div>  
                    </div>
               </div>
          </footer>
     )
}