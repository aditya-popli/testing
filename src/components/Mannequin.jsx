import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const Mannequin = () => {
  const ringRef = useRef(null);
  const sectionRef = useRef(null);
  const totalSteps = 4;
  const stepAngle = 360 / totalSteps;

  useGSAP(() => {
    const steps = gsap.utils.toArray('.step-label');

    // Create ScrollTrigger for pinning and updating rotation on scroll
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "+=300%",
      pin: true,
      anticipatePin: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        const snappedProgress = Math.round(progress * totalSteps) / totalSteps;
        gsap.set(ringRef.current, { rotation: -snappedProgress * 360 });
      },
    });

    // Animate step labels
    steps.forEach((step, i) => {
      gsap.fromTo(step,
        {
          opacity: 0.3,
          scale: 0.8,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: `top+=${i * 75}% top`,
            end: `top+=${(i + 1) * 75}% top`,
            scrub: 0.5,
          },
        }
      );
    });
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-screen bg-[#F3E3D3] overflow-hidden"
    >
      <div className="absolute top-[15%] left-1/2 w-[900px] h-[450px] overflow-hidden -translate-x-1/2 pointer-events-none">
        <div
          ref={ringRef}
          className="absolute w-[900px] h-[900px] border-[3px] border-dashed border-[#562D33] rounded-full left-1/2 -translate-x-1/2"
          style={{
            top: "0px",
            transformOrigin: "center center",
          }}
        >
          {["Step 1", "Step 2", "Step 3", "Step 4"].map((step, i) => {
            const angle = (i * 360) / totalSteps;

            return (
              <div
                key={i}
                className="step-label absolute text-[#562D33] font-bold text-xl"
                style={{
                  left: "50%",
                  top: "50%",
                  transform: `rotate(${angle}deg) translateY(-450px) rotate(-${angle}deg)`,
                  transformOrigin: "center center",
                }}
              >
                {step}
              </div>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2">
        <img
          src="/mannequin.png"
          alt="Mannequin"
          className="h-[70vh] object-cover"
          style={{
            filter:
              "drop-shadow(0px 15px 25px rgba(0,0,0,0.35)) drop-shadow(0px 5px 10px rgba(0,0,0,0.2))",
          }}
        />
      </div>
    </section>
  );
};

export default Mannequin;