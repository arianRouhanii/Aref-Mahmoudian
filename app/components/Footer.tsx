import Image from "next/image"
import Link from "next/link"
export default function Footer() {
    return (
        <div className="w-full border-t border-white/20 flex flex-col relative overflow-hidden lg:flex-row text-white bg-black text-xl md:text-3xl xl:py-20 px-3 py-6 border-dashed xl:px-38 gap-5">
            <Image
                alt=""
                src="/pattern.png"
                width={600}
                height={400}
                className="absolute opacity-20 rotate-90 -bottom-50 right-5 -scale-[1] flex"
            />
            <div className="flex flex-col md:flex-row gap-5 w-full lg:w-2/3 ">
                <Link href={''} className="w-full flex-row lg:w-1/2 flex gap-3 outline-none">
                    <Image src={'/logo.png'} alt="" width={60} height={60} className="w-10 h-10 md:w-15 md:h-15"></Image>
                    <div style={{ fontFamily: "Nomark" }} className="md:text-xl text-sm flex flex-col">
                        <h1>AREF</h1>
                        <h1>MAHMOUDIAN</h1>
                    </div>
                </Link>
                <div className="w-full lg:w-1/2 gap-5 flex flex-row lg:flex-col">
                    <p className="text-xl hidden lg:flex">Contact us</p>
                    <p className="underline">info@domain.com</p>
                    <p className="underline">+989132281550</p>
                </div>
            </div>
            <div className="w-full lg:w-1/3">
                <p>Tailor how your AI interacts with others by adjusting communication styles and professional goals. Ensure your persona reflects your unique voice.Tailor how your AI interacts with others .</p>
            </div>
        </div>
    )
}