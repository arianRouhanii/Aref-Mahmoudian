import Image from "next/image"
import Link from "next/link"
export default function Header() {
    return (
        <div className="w-full flex flex-row items-center text-white absolute xl:py-20 px-3 py-3 xl:px-38 z-50">
            <Link href={''} className="flex-row flex gap-3 outline-none">
                <Image src={'/logo.png'} alt="" width={60} height={60} className="w-10 h-10 md:w-15 md:h-15"></Image>
                <div style={{ fontFamily: "Nomark" }} className="text-xl hidden md:flex flex-col">
                    <h1>AREF</h1>
                    <h1>MAHMOUDIAN</h1>
                </div>
            </Link>
        </div>
    )
}
