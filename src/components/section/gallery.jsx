"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import SectionTitle from "../ui/sectionTitle";
import { staticBluarDataUrl } from "@/lib/staticBluarDataUrl";

const Gallery = ({ data, text_muted, bg_muted }) => {
  const [expendItem, setExpendItem] = useState("02");
  return (
    <section className="pt-20">
      <div className="container-fluid">
        <SectionTitle
          sectionName={"Gallery"}
          sectionTitle={"Exploring Our Creations"}
          sectionDesc={"Where Imagination Takes Flight, and Excellence Blossoms"}
          link={"/project-archive"}
          button_text={"View All Projects"}
          bg_muted={bg_muted}
          text_muted={text_muted}
        />
      </div>
      <div className="flex flex-col flex-wrap pt-14 sm:flex-row 2sm:pt-20 lg:flex-nowrap lg:pt-30">
        {data.map(({ id, img, img_desc, img_title, link }) => {
          return (
            <div
              key={id}
              onMouseEnter={() => setExpendItem(id)}
              onMouseLeave={() => setExpendItem("02")}
              className={` ${expendItem === id ? "basis-[50%] lg:basis-[47%]" : "basis-[30%] lg:basis-[20%]"} group relative min-h-[420px] flex-grow overflow-hidden transition-all duration-700 sm:min-h-[750px]`}>
              <div className='after:contents-[""] absolute left-0 top-0 z-10 flex h-full w-full flex-col justify-between py-[30px] pl-5 pr-5 after:absolute after:bottom-0 after:left-0 after:z-[-1] after:h-1/2 after:w-full after:bg-bottom-liner 2xl:pl-[30px] 2xl:pr-0'>
                <h3
                  className={`webkit-text-stroke-width-1 webkit-text-stroke-white text-6xl font-extrabold leading-120 text-transparent transition-all duration-700 ${expendItem === id ? "webkit-text-stroke-primary" : ""}`}>
                  {id}
                </h3>
                <div
                  className={`flex 2xl:flex-row ${expendItem === id ? "flex-col" : "flex-col sm:flex-row"} items-start justify-between 2xl:items-end`}>
                  <Link
                    href={link}
                    className="relative min-w-48 max-w-60 text-3xl font-bold leading-135 text-white 2sm:text-4xl 2xl:min-w-56">
                    {img_title}
                  </Link>
                  <p
                    className={`min-w-72 overflow-hidden font-semibold text-secondary-foreground transition-all duration-700 xl:min-w-80 2xl:max-w-80 3xl:min-w-[420px] 3xl:max-w-[421px] ${expendItem === id ? "opacity-100" : "opacity-100 sm:opacity-0"}`}>
                    {img_desc}
                  </p>
                </div>
              </div>
              <Image
                src={img}
                alt={img_title}
                loading="lazy"
                placeholder="blur"
                blurDataURL={staticBluarDataUrl}
                width={"auto"}
                height={"auto"}
                className="h-full min-h-[420px] w-full object-cover sm:min-h-[750px]"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Gallery;
