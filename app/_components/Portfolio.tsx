export default function Portfolio() {

    return (
        <div className="bg-black sm:gap-20 gap-5 flex flex-col">
            <p className="text-center pl-3 sm:pl-0 sm:text-6xl text-white  font-bold sm:font-normal sm:pb-10 text-4xl">Portfolio</p>
            <div className="w-full bg-black flex flex-col sm:flex-row h-[200px] sm:h-[500px]">
                <div className="w-full h-full relative flex justify-center items-center">
                    <div
                        className="border-y border-white sm:border-0 absolute inset-0 bg-cover bg-center bg-[url('/portfolio.png')]"
                    ></div>
                    <div className="absolute inset-0 bg-black/50"></div>
                </div>
                <button className="sm:h-full w-full mt-5 sm:mt-0 sm:w-20 sm:bg-[#3C0606] sm:from-[#3C0606] sm:to-[#3C0606] bg-gradient-to-l from-black via-[#3C0606] to-black text-white flex items-center justify-center relative">
                    <p className='sm:rotate-270 text-3xl sm:text-6xl opacity-50 sm:opacity-10'>MORE</p>
                    <svg width="13" height="21" viewBox="0 0 13 21" fill="none" className='sm:flex absolute hidden'>
                        <rect y="2.11719" width="2.99196" height="14.2118" rx="1.49598" transform="rotate(-45 0 2.11719)" fill="white" />
                        <rect x="2.21875" y="20.1211" width="2.99196" height="14.2118" rx="1.49598" transform="rotate(-135 2.21875 20.1211)" fill="white" />
                    </svg>
                </button>
            </div>
        </div>
    )
}
