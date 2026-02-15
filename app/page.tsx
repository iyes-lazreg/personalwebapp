import Image from "next/image";

export default function Home() {
  return (
  
    <div className="flex  items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex  w-full max-w-3xl flex-col items-center justify-between bg-white dark:bg-black pl-4  pr-4 pt-4">
                   <h1 className="font-mono text-center text-4xl text-blue-900">Site Web d'Iyes Lazreg</h1>
                   <div className="relative h-[500px] w-full"> 
                    <Image
                      src="/coding.svg"
                      alt="coding"
                      fill 
                      className="object-contain" 
                    />
                  </div>
                      <p className="text-2xl font-mono  ">Contact: iyeslazreg9@gmail.com</p>

      </main>


    </div>
 

  );
}
