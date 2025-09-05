import React, { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import collectionsData from "../data/collections.json";

gsap.registerPlugin(useGSAP);

const ASPECT_RATIO = 9 / 16; // width / height

const Collection = () => {
  const [collections] = useState(collectionsData);
  const [cardSize, setCardSize] = useState({ width: 300, height: 500 });
  const containerRef = useRef(null);

  // Animate cards
  useGSAP(
    () => {
      const cards = containerRef.current.querySelectorAll(".card");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, stagger: 0.2, duration: 0.8, ease: "power3.out" }
      );
    },
    { scope: containerRef }
  );

  // Calculate card size based on screen size
  const calculateCardSize = () => {
    const vh = window.innerHeight;
    const vw = window.innerWidth;

    // Exclude header height
    const headerHeight =
      document.getElementById("page-header")?.offsetHeight || 0;
    const availableHeight = vh - headerHeight - 32;

    let heightFactor = 0.78; 
    if (vw >= 1024) {
      heightFactor = 0.92; 
    } else if (vw < 640) {
      heightFactor = 0.97; 
    }

    const height = availableHeight * heightFactor;
    const width = height * ASPECT_RATIO;
    setCardSize({ width, height });
  };

  useEffect(() => {
    calculateCardSize();
    window.addEventListener("resize", calculateCardSize);
    return () => window.removeEventListener("resize", calculateCardSize);
  }, []);

  return (
    <div className="h-screen bg-black text-[#F3E3D3] font-collection flex flex-col overflow-hidden overflow-x-hidden">
      {/* Page Heading */}
      <header id="page-header" className="px-6 pt-8 pb-4 flex-shrink-0">
        <h1 className="text-4xl  md:text-5xl font-bold">COLLECTION</h1>
        <p className="mt-2 text-gray-400 text-lg">
          Explore our curated selection of innovations.
        </p>
      </header>

      {/* Card Carousel */}
      <main
        ref={containerRef}
        className="flex-1 w-full overflow-x-auto flex gap-6 px-6 py-6 snap-x snap-mandatory scrollbar-hide items-center"
      >
        {collections.map((item, index) => (
          <div
            key={index}
            className="card snap-center relative rounded-2xl shadow-lg flex-shrink-0 overflow-hidden"
            style={{
              height: `${cardSize.height}px`,
              width: `${cardSize.width}px`,
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              className="absolute  w-full h-full object-cover"
            />
            {/* <div className="absolute inset-0 bg-black/40"></div> */}
            
          </div>
        ))}
      </main>
    </div>
  );
};

export default Collection;
