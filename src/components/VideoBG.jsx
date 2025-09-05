import React from "react";

const VideoBackground = () => {
  return (
    <div className="relative w-full text-white overflow-x-hidden">
      {/* Fixed Background Video */}
      <video
        className="fixed top-0 left-0 w-full h-full object-cover z-[-1] overflow-x-hidden"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Center Logo Section */}
      <section className="h-screen flex items-center justify-center top-0 z-10">
        <img
          src="/logo.png"
          alt="Logo"
          className="h-72 w-auto "
        />
      </section>

    </div>
  );
};

export default VideoBackground;
