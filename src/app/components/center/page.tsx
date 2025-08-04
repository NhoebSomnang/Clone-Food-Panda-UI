import Image from "next/image";
export type Logo ={
     imageUrl: string;
}
type LogoProps ={
     logos: Logo[];
}
export default function Center({ logos }: LogoProps){
     return(
          <div className="relative mt-10 w-full h-96 bg-gray-100 px-6">
               <h1 className="text-4xl font-bold pt-10">ទាញយកកម្មវិធី​ foodpanda</h1>
               <div className="mt-6 w-full h-80 bg-gray-600 rounded-xl">
                    <h1 className="p-6 text-2xl font-bold text-white">កុម្ម៉ង់អាហារដែល​អ្នកចូលចិត្ត និងអីវ៉ាន់ដែលអ្នកត្រូវការ</h1>
                    <Image
                            src="/image/chefkitchen.png"
                            alt="Food Delivery"
                            width={100}
                            height={200}
                            priority
                            className="mt-6 ml-10 object-fit h-32"
                          />
                    <h1 className="absolute left-50 bottom-18 text-lg text-white">ភោជនីយដ្ឋាននិងហាងទំនិញដែលអ្នកចូលចិត្ត<br/>មកដល់ត្រឹមមួយឃ្លីក។ ស្វែងរកអាហារដែលអ្នក<br/>កំពុងឃ្លាន ទំនិញដែលអ្នកត្រូវការ និងចង់បាន<br/>យ៉ាងងាយ។ ចាំអីទៀត ទាញយកកម្មវិធីតោះ។</h1>  
                    <div className="flex items-center gap-4 mt-6 px-14">
                         {logos.map((logo, index) => (
                              <Image
                                   key={index}
                                   src={logo.imageUrl}
                                   alt={`Logo ${index + 1}`}
                                   width={100}
                                   height={100}
                                   className="h-10 w-36 object-cover rounded-lg cursor-pointer"
                              />
                         ))}
                    </div>     
               </div>

          </div>
     )
}