import Link from "next/link"
import Image from "next/image"
export default function About() {
    return (
        <div className="h-[90vh] sm:h-[100vh] text-center xl:text-start bg-black items-center text-white flex flex-col px-3 xl:flex-row justify-between relative overflow-hidden gap-50" dir="rtl">
            <div className="-right-80 left-0 absolute flex flex-row  items-center justify-between gap-50">
                <Image alt="" src={'/pattern.png'} width={1200} height={1200} className="rotate-270  opacity-20 "></Image>
                <Image alt="" src={'/person.jpg'} width={700} height={700} className="h-full opacity-20 xl:flex hidden"></Image>
            </div>
            <div className="w-full xl:w-1/2 xl:pr-38 flex flex-col h-full gap-5 items-center xl:items-start justify-center " dir="ltr">
                <div className="text-xl sm:text-3xl md:text-4xl opacity-90">
            <p className="text-center pl-3 sm:pl-0 sm:text-6xl text-white  font-bold sm:font-normal pb-10 text-4xl visible xl:invisible">About the artist</p>
                    <p>Tailor how your AI interacts with others by adjusting communication styles and professional goals. Ensure your persona reflects your unique voice.</p>
                    <p>Tailor how your AI interacts with others by adjusting communication styles and professional goals. Ensure your persona reflects your unique voice.</p>
                </div>
                <div className="flex gap-4 mt-10">
                    <Link href="#" className="group relative overflow-hidden outline-none">
                        <button className="relative px-12 py-3 text-lg sm:text-2xl border border-white outline-none overflow-hidden">
                            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out bg-white" />
                            <span className="relative z-10 text-white group-hover:text-black transition-colors duration-300 flex flex-row items-center gap-3">
                                <p>More</p>
                                <svg width="19" height="16" viewBox="0 0 19 16" fill="none" className="group-hover:fill-black fill-white transition-colors duration-300">
                                    <path d="M18.7071 8.70711C19.0976 8.31658 19.0976 7.68342 18.7071 7.29289L12.3431 0.928932C11.9526 0.538408 11.3195 0.538408 10.9289 0.928932C10.5384 1.31946 10.5384 1.95262 10.9289 2.34315L16.5858 8L10.9289 13.6569C10.5384 14.0474 10.5384 14.6805 10.9289 15.0711C11.3195 15.4616 11.9526 15.4616 12.3431 15.0711L18.7071 8.70711ZM0 8V9H18V8V7H0V8Z" />
                                </svg>
                            </span>
                        </button>
                    </Link>
                </div>
            </div>
            <div className="md:w-1/2 hidden xl:flex justify-center items-center relative h-full pl-38" dir="ltr">
                <p className="text-8xl" style={{ fontFamily: "Nomark" }}>ABOUT THE ARTIST</p>
            </div>
        </div>
    )
}

