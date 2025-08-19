export default function Slider() {
    const images = [
        '/Carpet/Carpet3.png',
        '/Carpet/Carpet1.png',
        '/Carpet/Carpet2.png'
    ]

    return (
        <div className="w-full bg-black flex flex-col px-3 sm:px-0 items-center sm:flex-row h-[700px] sm:h-[350px] gap-5 sm:gap-0">
            {images.map((src, index) => (
                <div key={index} className="w-full sm:w-1/3 h-full relative flex justify-center items-end pb-5 sm:pb-0 sm:items-center border-[1px] border-gray-400 sm:border-x-[1px] sm:border-black">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${src})` }}
                    ></div>
                    <div className="absolute inset-0 bg-black/50"></div>
                    <p className="relative text-white text-lg sm:text-3xl md:text-4xl">Carpet designer</p>
                </div>
            ))}
            <button className="sm:h-full w-full sm:mt-0 sm:w-20 sm:bg-[#3C0606] sm:from-[#3C0606] sm:to-[#3C0606] bg-gradient-to-l from-black via-[#3C0606] to-black text-white flex items-center justify-center relative">
                <p className='sm:rotate-270 text-3xl sm:text-6xl opacity-50 sm:opacity-10'>MORE</p>
                <svg width="13" height="21" viewBox="0 0 13 21" fill="none" className='sm:flex absolute hidden'>
                    <rect y="2.11719" width="2.99196" height="14.2118" rx="1.49598" transform="rotate(-45 0 2.11719)" fill="white" />
                    <rect x="2.21875" y="20.1211" width="2.99196" height="14.2118" rx="1.49598" transform="rotate(-135 2.21875 20.1211)" fill="white" />
                </svg>
            </button>
        </div>
    )
}
