import { Metadata } from "next";
export const metadata: Metadata = {
  title: "៤០៤​ Ooops!",
};
export default function NotFound(){
     return (
          <div className="bg-black flex flex-col items-center justify-center min-h-screen">
               <h1 className="text-white">404 Not Found</h1>
               <p className="text-gray-400">The page you are looking for does not exist.</p>
               <p className="mt-4">
                    <a href="/" className="text-pink-600 hover:underline">Go back to Home</a>
               </p>
          </div>
     );
}    