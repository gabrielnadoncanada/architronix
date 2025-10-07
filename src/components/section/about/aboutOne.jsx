"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import about_img from "@/assets/images/about-image.jpg";
import SectionTitle from "../../ui/sectionTitle";
import { cardSlideAnimation, cn } from "@/lib/utils";
import { useInView } from "react-intersection-observer";
import SectionSidebarImg from "@/components/ui/sectionSidebarImg";
const AboutOne = ({ data, text_muted, bg_muted }) => {
  const { ref, inView, entry } = useInView({
    threshold: 0.0,
    triggerOnce: true,
  });
  return (
    <section className="pt-20">
      <div className="container-fluid">
        <SectionTitle
          sectionName={"About Us"}
          sectionTitle={"Foundations of Architronix "}
          sectionDesc={"Crafting Architectural Masterpieces and Designing Interior Wonders"}
          text_muted={text_muted}
          bg_muted={bg_muted}
        />
        <div
          className={cn(
            `mb-0 mt-[540px] bg-primary md:mt-44 lg:mt-25 xl:mb-20 xl:mt-[220px] ${bg_muted}`,
          )}>
          <div className="container">
            <div className="flex flex-col items-center gap-[66px] lg:flex-row">
              <SectionSidebarImg
                img={about_img}
                section_name={"about-bg"}
                className="-mb-25 -mt-[470px] md:-mt-25"
              />
              <ul className="mt-20 pb-10 lg:mt-0 lg:pb-0">
                {data.map(({ id, item, item_desc }) => {
                  return (
                    <li key={id} className="justify-between gap-10 pb-10 last:pb-0 lg:flex">
                      <svg
                        ref={ref}
                        strokeWidth="1"
                        className={`relative -top-2 left-3 mb-3 inline-block h-[65px] w-20 text-5xl font-extrabold leading-120 lg:mb-0 xl:text-6xl ${inView ? "stroke-dasharray-1000 stroke-dashoffset-1000 animate-text-line-animation stroke-secondary" : "fill-transparent stroke-secondary"}`}>
                        <text x="0%" dominantBaseline="middle" y="70%">
                          {id}
                        </text>
                      </svg>
                      <div className="max-w-[534px]">
                        <h4 className="text-3xl font-bold leading-135 text-secondary-foreground 2sm:text-4xl">
                          {item}
                        </h4>
                        <p className="text-lg font-normal text-secondary-foreground">{item_desc}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutOne;
