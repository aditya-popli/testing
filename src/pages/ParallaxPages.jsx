import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ScrollStack = () => {
  const containerRef = React.useRef(null);

  useGSAP(
    () => {
      const panels = gsap.utils.toArray(".panel");

      panels
        .slice()
        .reverse()
        .forEach((panel, revI) => {
          const i = panels.length - 1 - revI;

          gsap.set(panel, { zIndex: i + 1 });

          const inner = panel.querySelector(".panel-inner");
          gsap.set(inner, { y: `${i * 20}vh` }); // stairway offset

          if (i < panels.length - 1) {
            // Panels 1–3 → stairway
            ScrollTrigger.create({
              trigger: panel,
              start: () => `top top+=${i * 20}vh`,
              end: () => `+=${(panels.length - i - 1) * window.innerHeight}`,
              pin: true,
              pinSpacing: false,
              invalidateOnRefresh: true,
            });
          } else {
            // Panel 4 → stick until its bottom, then release
            ScrollTrigger.create({
              trigger: panel,
              start: () => `top top+=${i * 10}vh`,
              end: "bottom bottom", // stop when panel ends
              pin: true,
              pinSpacing: true, // reserve proper space
              invalidateOnRefresh: true,
            });
          }
        });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="bg-gray-100">
      {/* Panel 1 */}
      <div className="panel relative h-screen overflow-hidden flex flex-col">
        <div className="absolute inset-0 h-full w-full bg-[url('/8.png')] bg-cover bg-center"></div>
        <div className="panel-inner flex flex-col h-full relative z-10 bg-black/40 overflow-hidden">
          <div className="flex-1 p-4 text-white overflow-auto">
            Content 1: Scroll within if needed...
          </div>
        </div>
      </div>

      {/* Panel 2 */}
      <div className="panel relative h-screen overflow-hidden flex flex-col">
        <div className="absolute inset-0 h-full w-full bg-[url('/3.png')] bg-cover bg-center"></div>
        <div className="panel-inner flex flex-col h-full relative z-10 bg-black/40 overflow-hidden">
          <div className="flex-1 p-4 text-white overflow-auto">
            Content 2: Scroll within if needed...
          </div>
        </div>
      </div>

      {/* Panel 3 */}
      <div className="panel relative h-screen overflow-hidden flex flex-col">
        <div className="absolute inset-0 h-full w-full bg-[url('/5.png')] bg-cover bg-center"></div>
        <div className="panel-inner flex flex-col h-full relative z-10 bg-black/40 overflow-hidden">
          <div className="flex-1 p-4 text-white overflow-auto">
            Content 3: Scroll within if needed...
          </div>
        </div>
      </div>

      {/* Panel 4 */}
      <div className="panel relative h-screen overflow-hidden flex flex-col">
        <div className="absolute inset-0 h-full w-full bg-[url('/images/panel4.jpg')] bg-cover bg-center"></div>
        <div className="panel-inner flex flex-col h-full relative z-10 bg-black/40 overflow-hidden">
          <div className="flex-1 p-4 text-white overflow-auto">
            Content 4: Scroll within if needed...
          </div>
        </div>
      </div>

      {/* Next normal section */}
      <div className="h-screen bg-red-200 flex items-center justify-center text-3xl font-bold z-50">
        🚀 Next Section Content Here
      </div>
    </div>
  );
};

export default ScrollStack;
