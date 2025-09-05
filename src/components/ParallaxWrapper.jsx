import React, { useEffect, useState, useRef } from "react";

const ParallaxWrapper = ({ cards, headerHeight = 100 }) => {
  const [scrollY, setScrollY] = useState(0);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getCardStyle = (index) => {
    if (!wrapperRef.current) return {};
    const wrapperTop = wrapperRef.current.offsetTop;
    const sectionStart = wrapperTop + index * window.innerHeight;
    const sectionEnd = wrapperTop + (index + 1) * window.innerHeight;

    // before card enters
    if (scrollY < sectionStart) {
      return {
        transform: `translateY(100vh)`,
        opacity: 0,
        zIndex: index + 1,
      };
    }

    // after card has stacked
    if (scrollY >= sectionEnd) {
      const stackOffset = index * headerHeight;
      return {
        transform: `translateY(${stackOffset}px)`,
        opacity: 1,
        zIndex: index + 1,
      };
    }

    // while entering
    const progress = (scrollY - sectionStart) / window.innerHeight;
    const stackOffset = index * headerHeight;
    return {
      transform: `translateY(${100 - progress * (100 - stackOffset / (window.innerHeight / 100))}vh)`,
      opacity: Math.min(1, progress * 2),
      zIndex: index + 1,
    };
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      {/* Spacer to create scrolling height */}
      <div style={{ height: `${cards.length * 100}vh` }} />

      {/* Sticky container */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        {cards.map((card, index) => {
          const style = getCardStyle(index);

          return (
            <div
              key={card.id || index}
              className="absolute w-full h-screen transition-transform duration-500 ease-out"
              style={style}
            >
              <div
                className={`w-full h-full bg-gradient-to-br ${card.bgGradient} flex flex-col`}
              >
                {/* Header (always visible once stacked) */}
                <div
                  className="flex-shrink-0 px-8 py-12 border-b border-white/10"
                  style={{ height: `${headerHeight}px` }}
                >
                  <h2 className="text-4xl md:text-6xl font-bold text-white mb-2">
                    {card.title}
                  </h2>
                  <div className="w-20 h-1 bg-white/30 rounded"></div>
                </div>

                {/* Content (hidden once stacked) */}
                <div className="flex-1 flex items-center justify-center px-8 py-12">
                  <div className="max-w-4xl">
                    <p className="text-xl md:text-2xl text-white/90 leading-relaxed mb-8">
                      {card.content}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ParallaxWrapper;
