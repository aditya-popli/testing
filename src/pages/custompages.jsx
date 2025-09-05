// custompages.jsx
import ParallaxWrapper from "../components/ParallaxWrapper";

export default function CustomPages() {
  const homeCards = [
    {
      id: 1,
      title: "Welcome to Our Platform",
      content: "Some intro text here...",
      bgGradient: "from-blue-600 via-blue-700 to-purple-800",
    },
    {
      id: 2,
      title: "Analytics",
      content: "Analytics description here...",
      bgGradient: "from-purple-600 via-purple-700 to-pink-800",
    },
  ];

  return (
    <div>
      <ParallaxWrapper cards={homeCards} />
    </div>
  );
}
