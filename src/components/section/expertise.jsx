"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import SectionTitle from "../ui/sectionTitle";
import expertise_bg from "@/assets/images/expertise.jpg";
import Title from "../ui/title";
import { cardSlideAnimation } from "@/lib/utils";
import SectionSidebarImg from "../ui/sectionSidebarImg";
const Expertise = ({ data }) => {
  return (
    <section className="mt-20">
      <div className="container-fluid">
        <SectionTitle
          sectionName={"Expertise"}
          sectionTitle={"Mastering the Art of Design"}
          sectionDesc={"Where Creativity Meets Proficiency"}
        />
        <div className="mt-14 bg-secondary 2sm:mt-20 lg:mt-30">
          <div className="flex flex-col items-center gap-15 lg:flex-row">
            <div>
              <SectionSidebarImg
                img={expertise_bg}
                section_name={"Expertise-bg"}
                className={"h-full w-full"}
              />
            </div>
            <div className="w-full max-w-[609px] px-3 py-7 2xl:py-0">
              <Title title_text={"Expertise Progress"} className={"mb-14 2xl:mb-20"} />
              <div className="">
                {data.map(({ id, achieve, skill_name }) => {
                  return (
                    <div key={id} className="relative mt-16 h-[1px] w-full bg-primary_rgba">
                      <div
                        className={`absolute -top-[2.5px] left-0 h-[5px] bg-primary`}
                        style={{ width: achieve, transition: "width 1s ease-in-out" }}>
                        <span className="absolute bottom-full left-0 mb-2 font-semibold text-primary-foreground">
                          {skill_name}
                        </span>
                        <span className="absolute -right-4 bottom-full mb-2 font-semibold text-primary-foreground">
                          {achieve}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Expertise;
