import { useState, useRef, useEffect } from "react";

export default function Adventure() {
  const circles = [
    { year: 1365, text: "Beginning of artistic activity & apprenticeship in the carpet coloring office." },
    { year: 1369, text: "Establishing a carpet painting office along with 4 apprentices (coloring in the style of Na'in-Qom-Isfahan) professional hand dotting & teaching apprentices." },
    { year: 1370, text: "Starting studies in the field of general painting at the Central University of Tehran (Bachelor of Painting).Beginning of activities in the field of music (tar and setar)" },
    { year: 1375, text: "The beginning of drafting activities for the first time in Isfahan (Naghsh Saz software)" },
    { year: 1378, text: "Familiarity with the Booria software & support & assistance for improvement & speed in the performance of this software" },
    { year: 1380, text: "Getting familiar with Photoshop software & its application in carpet coloring.Establishment of the Kabood Visual Arts Academy (education in carpet design & coloring)" },
    { year: 1383, text: "Restoration & decoration period of historical buildings: 1- Restoration of the painting in the Shah Neshin of Chalshtar Castle. 2- Restoration of the Aini room in Shahr-e Kord. 3- Restoration of the decorations & paintings of the Imamzadeh Do Masoom in Shahr-e Kord. 4- Restoration of part of the Alighapoo Palace. 5- Restoration of 8 window panels overlooking the courtyard of Seyyed Mosque in Isfahan (restoration of hardware & glazing without adhesive)." },
    { year: 1386, text: "Beginning professional design activity with pencil & paper (designing in the field of carpets from Qom, Isfahan, Naein , Chaharmahal-o-Bakhtiari , & tapestry)" },
    { year: 1390, text: "Creating a new method in carpet design. Teaching design based on artistic rules & the analysis & categorization of elements." },
    { year: 1395, text: "Start professional design activities with software.('Method 1':50% hand design & 50% design with Booria. 'Method2':100% design with Booria software.)" },
    { year: 1402, text: "Restarting hand design (spontaneously) - without computer & xerox facilities." },
    { year: 1403, text: "Professional playing of the tar & setar." },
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
    <div className="w-full bg-black flex flex-col text-white text-xl sm:text-4xl relative items-center justify-center pb-20 gap-10 md:gap-20">
      <p></p>
      <div className="relative w-full overflow-hidden ">
        <div className="absolute top-3/4 left-0 w-full h-px bg-white -translate-y-1/2"></div>
        <div
          ref={containerRef}
          className="flex transition-transform duration-500 items-center  "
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
      <div className="px-3 xl:px-44 text-center z-10 flex flex-col gap-4 h-40 overflow-y-scroll">
        <p>{circles[selected].text}</p>
      </div>
    </div>
  );
}
