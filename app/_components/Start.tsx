import Link from "next/link"
import Image from "next/image"

export default function Start() {
    return (
        <div className="h-[90vh] sm:h-screen bg-black text-white flex flex-col xl:flex-row items-center px-3 justify-between relative overflow-hidden">
            <Image 
                alt="" 
                src="/pattern.png" 
                width={700} 
                height={700} 
                className="absolute opacity-30 rotate-90 top-0 left-0 hidden lg:flex"
            />
            <div className="flex flex-col h-full sm:gap-5 justify-center pt-20 xl:pl-36 lg:pt-40 text-left">
                <div style={{ fontFamily: "Nomark" }} className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-opacity-90">
                    <h1>AREF</h1>
                    <h1>MAHMOUDIAN</h1>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl text-opacity-90 mt-4 lg:mt-0">
                    Carpet Designer & Musician
                </h2>

                <div className="flex flex-row gap-6 sm:gap-12 mt-8">
                    <Link href="#" className="group relative overflow-hidden outline-none">
                        <button className="relative px-8 sm:px-12 py-3 text-xl sm:text-2xl border border-white outline-none overflow-hidden">
                            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out bg-white" />
                            <span className="relative z-10 text-white group-hover:text-black transition-colors duration-300">
                                Portfolio
                            </span>
                        </button>
                    </Link>
                    <Link href="#" className="group relative overflow-hidden outline-none">
                        <button className="relative px-8 sm:px-12 py-3 text-xl sm:text-2xl border border-white outline-none overflow-hidden">
                            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out bg-white" />
                            <span className="relative z-10 text-white group-hover:text-black transition-colors duration-300">
                                Contact us
                            </span>
                        </button>
                    </Link>
                </div>
            </div>
            <div className="flex justify-center mt-10 lg:mt-0 xl:pr-36">
                <Image 
                    alt="" 
                    src="/person.jpg" 
                    width={700} 
                    height={700} 
                    className="scale-x-[-1] w-64 h-64 sm:w-96 sm:h-96 lg:w-[700px] lg:h-[700px] object-cover"
                />
            </div>
        </div>
    )
}
