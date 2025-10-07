"use client";
import React, { useState, useEffect } from "react";
import { GoArrowUp } from "react-icons/go";

const ScrollCircle = () => {
  const [scrollPercentage, setScrollPercentage] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.body.clientHeight;
      const scrollableHeight = documentHeight - windowHeight;
      const scrollPercentage = (scrollPosition / scrollableHeight) * 100;
      setScrollPercentage(scrollPercentage);
      setShowBackToTop(scrollPosition > 350);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <div
      onClick={scrollToTop}
      className={`${showBackToTop ? "block" : "hidden"} fixed bottom-5 right-5 z-20 cursor-pointer rounded-full bg-primary shadow-[rgba(13,_38,_76,_0.19)_0px_9px_20px]`}>
      <svg
        className="h-14 w-14 sm:h-16 sm:w-16"
        width="100%"
        height="100%"
        viewBox="-1 -1 102 102"
        stroke="white"
        strokeWidth={5}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round">
        <path
          d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"
          style={{
            strokeDasharray: "307.919, 307.919",
            strokeDashoffset: 307.919 - (scrollPercentage * 307.919) / 100,
          }}></path>
      </svg>
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform text-white">
        <GoArrowUp className="text-4xl" />
      </span>
    </div>
  );
};

export default ScrollCircle;
