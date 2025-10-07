"use client";
import { cn } from "@/lib/utils";
import { useScroll, useTransform, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import RightArrow from "@/assets/icons/rightArrow";
import ButtonOutline from "./buttons/buttonOutline";

const SectionTitle = ({
  sectionName,
  sectionTitle,
  sectionDesc,
  text_muted,
  bg_muted,
  link,
  button_text,
}) => {
  const [scroll, setScroll] = useState(false);
  const [scrollHeight, setScrollHeight] = useState(0);
  const containerRef = useRef();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "end 0.0"],
  });

  let scrollValue;
  if (scroll) {
    scrollValue = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  } else {
    scrollValue = useTransform(scrollYProgress, [0, 0], ["0%", `${scrollHeight / 3}px`]);
  }
  useEffect(() => {
    document.addEventListener("scroll", () => {
      if (window.scrollY > 200) {
        setScroll(true);
      } else {
        setScrollHeight(window.scrollY);
        setScroll(false);
      }
    });
  }, []);
  return (
    <>
      <div ref={containerRef} className="overflow-x-hidden">
        <motion.div style={{ translateX: scrollValue, transitionDuration: "1s" }}>
          <h1 className="webkit-text-stroke-width-1 webkit-text-stroke-primary whitespace-nowrap text-[100px] font-extrabold leading-135 text-transparent opacity-20 sm:text-[140px] md:text-[170px] lg:text-[200px] xl:text-[324px]">
            {sectionName}
          </h1>
        </motion.div>
      </div>
      <div className="container relative">
        <div
          className={cn(
            `after:contents-[""] -mt-16 ml-3 after:absolute after:left-[12px] after:top-0 after:h-full after:w-[1px] after:bg-primary md:ml-7 lg:ml-9 xl:-mt-52 xl:ml-12.5`,
          )}>
          <h2
            className={cn(
              `mb-5 font-extrabold leading-110 text-primary-foreground [font-size:_clamp(48px,7vw,130px)] ${text_muted}`,
            )}
            dangerouslySetInnerHTML={{ __html: sectionTitle }}
          />
          <span className={cn(`block h-[1px] w-[300px] bg-primary ${bg_muted}`)}></span>
          <div className="flex flex-col justify-between md:flex-row md:items-center">
            <h5
              className={cn(
                `mb-7 mt-4 max-w-[690px] text-2xl font-semibold !leading-160 text-primary-foreground sm:text-3xl md:mb-0 lg:text-[35px] ${text_muted}`,
              )}>
              {sectionDesc}
            </h5>
            {button_text && (
              <Link href={link}>
                <ButtonOutline className={cn(`px-3 after:left-0 2sm:px-10 after:${bg_muted}`)}>
                  {button_text} <RightArrow height={"22"} width={"35"} />{" "}
                </ButtonOutline>
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default SectionTitle;
