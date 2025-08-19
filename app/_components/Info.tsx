import Image from "next/image"
export default function Info() {
    return (
        <div className="w-full bg-black flex flex-row text-[white]/50  px-3 text-lg sm:text-3xl md:text-4xl relative items-center justify-center">
            <Image src={'/Info.png'} alt="" width={1600} height={1600} className="absolute opacity-50"></Image>
            <div className="xl:mx-44 sm:my-72 my-20 text-center z-10 gap-3 sm:gap-10 flex flex-col sm:pt-40">
                <p>
                    Tailor how your AI interacts with others by adjusting communication styles and professional goals. Ensure your persona reflects your unique voice.Tailor how your AI interacts with others by adjusting communication styles and professional goals. Ensure your persona reflects your unique voice.Tailor how your AI interacts with others by adjusting communication styles and professional goals. Ensure your persona reflects your unique voice.Tailor how your AI interacts with others by adjusting communication styles and professional goals. Ensure your persona reflects your unique voice.Tailor how your AI interacts with others by adjusting communication styles and professional goals. Ensure your persona reflects your unique voice.
                </p>
                <p>
                    Tailor how your AI interacts with others by adjusting communication styles and professional goals. Ensure your persona reflects your unique voice.Tailor how your AI interacts with others by adjusting communication styles and
                    professional goals. Ensure your
                </p>
                <p>
                    persona reflects your unique voice.Tailor how your AI interacts with others by adjusting communication styles and professional goals. Ensure your persona reflects your unique voice.Tailor how your AI interacts with others by adjusting communication styles and professional goals. Ensure your persona reflects your unique voice.
                </p>
            </div>
        </div>
    )
}
