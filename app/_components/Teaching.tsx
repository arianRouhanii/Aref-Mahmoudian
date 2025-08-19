import { useState, useRef, useEffect } from "react";

export default function Teaching() {
    const circles = [
        { year: 1376, text: "Islamic Azad University, Najaf Abad Unit (Computer Applications in Carpet Design)" },
        { year: 1378, text: "Shahid Farsi University of Applied Sciences (Carpet Design with Software - Teaching Hand Design)" },
        { year: 1383, text: "Naghsh Jahan Applied Science University - for 5 years (Carpet Design - Illumination Design).Education at Isfahan University of Art (Campus - Teaching Computer Design and the Evolution of Patterns)" },
        { year: 1385, text: "Teaching basic & advanced design at Farsan University of Art (4 semesters) " },
        { year: 1389, text: "Teaching at Sepehr University of Isfahan with the naghshsaz software." },
        { year: 1390, text: "Teaching design at the Islamic Azad University, Najafabad Unit (Basic design & levels 4 & 5)" },
        { year: 1392, text: "Teaching design at the Islamic Azad University, Najafabad Unit (advanced traditional pattern design 4 & 5)" },
        { year: 1395, text: "Teaching at a private school (beginner & intermediate design)" },
        { year: 1402, text: "Teaching design at the University of Art in Isfahan (Campus - Design 4)" },
    ];

    const [selected, setSelected] = useState(2);
    const containerRef = useRef<HTMLDivElement>(null);
    const [translateX, setTranslateX] = useState(0);
    const [visibleCount, setVisibleCount] = useState(3);

    useEffect(() => {
        const updateVisibleCount = () => {
            if (window.innerWidth >= 768) setVisibleCount(5);
            else setVisibleCount(3);
        };

        updateVisibleCount();
        window.addEventListener("resize", updateVisibleCount);
        return () => window.removeEventListener("resize", updateVisibleCount);
    }, []);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const totalWidth = container.offsetWidth;
        const circleWidth = totalWidth / visibleCount;

        let startIndex = selected - Math.floor(visibleCount / 2);
        if (startIndex < 0) startIndex = 0;
        if (startIndex > circles.length - visibleCount) startIndex = circles.length - visibleCount;

        setTranslateX(-circleWidth * startIndex);
    }, [selected, visibleCount]);

    return (
        <div className="w-full  bg-black flex flex-col text-white text-xl sm:text-4xl relative items-center justify-center pt-10 pb-60 sm:pt-40 sm:pb-40 gap-10 md:gap-20">
            <p className="text-center w-full pl-3 sm:pl-0 sm:text-6xl text-white  font-bold sm:font-normal sm:pb-10 text-4xl">Teaching</p>
            <div className="relative w-full overflow-hidden bg-gradient-to-b">
                <div className="absolute top-3/4 left-0 w-full h-px bg-white -translate-y-1/2"></div>
                <div
                    ref={containerRef}
                    className="flex transition-transform duration-500 items-center"
                    style={{ transform: `translateX(${translateX}px)` }}
                >
                    {circles.map((c, idx) => (
                        <div
                            key={c.year}
                            className="flex flex-col items-center cursor-pointer"
                            style={{ flex: `0 0 ${100 / visibleCount}%` }}
                            onClick={() => setSelected(idx)}
                        >
                            <span className="mb-2">{c.year}</span>
                            <div
                                className={`w-10 h-10 rounded-full border border-white mx-auto transition-colors duration-300 ${selected === idx ? "bg-black" : "bg-white"
                                    }`}
                            ></div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="px-3 xl:mx-44 text-center z-10 flex flex-col gap-4 h-10">
                <p>{circles[selected].text}</p>
            </div>
        </div>
    );
}
