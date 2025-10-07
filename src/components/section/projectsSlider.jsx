"use client";
import React, { useRef } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import SectionTitle from "../ui/sectionTitle";

import RightArrow from "@/assets/icons/rightArrow";
import { cn } from "@/lib/utils";
import ButtonOutline from "../ui/buttons/buttonOutline";
import ButtonFill from "../ui/buttons/buttonFill";
import { projectsData } from "@/lib/fackData/projectsData";

const ProjectsSlider = ({ data, text_muted, bg_muted }) => {
  const swiperRef = useRef();
  const pagination = {
    clickable: true,
    el: ".project-pagination",
    renderBullet: function (index, className) {
      return `
            <div class='opacity-0 relative h-0 translate-y-15 ${className}'>
                <h2 class='text-secondary-foreground leading-120 [font-size:_clamp(48px,8vw,82px)] font-extrabold '>${projectsData[index].project_name}</h2>
                <a href="/project-single" class='text-secondary-foreground mt-[30px]'>${projectsData[index].project_desc}</a>
            </div>
            `;
    },
  };
  return (
    <section className="pt-20">
      <div className="container-fluid">
        <SectionTitle
          sectionName={"Projects"}
          sectionTitle={"Creative Showcase"}
          sectionDesc={"Where Imagination Meets Reality in Every Frame"}
          button_text={"All Projects"}
          link={"/project-archive"}
          bg_muted={bg_muted}
          text_muted={text_muted}
        />
      </div>
      <div className="container-fluid relative pt-14 2sm:pt-20 lg:pt-30">
        <Swiper
          slidesPerView={1}
          loop
          speed={500}
          autoplay={{
            delay: 4000,
          }}
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
          pagination={pagination}
          modules={[Pagination, Navigation, Autoplay]}>
          {data.map(({ id, area, client, project_img, project_type, project_year }) => {
            return (
              <SwiperSlide key={id}>
                <div
                  className='after:contents-[""] ml-auto max-w-[1550px] bg-cover bg-no-repeat pb-[70px] pt-[500px] after:absolute after:right-0 after:top-0 after:z-[1] after:h-full after:w-full after:max-w-[1550px] after:bg-bottom-liner lg:pt-[758px]'
                  style={{ backgroundImage: `url(${project_img.src})` }}>
                  <div className="relative z-10 -mt-36 ml-auto flex max-w-[1166px] justify-center gap-4 pr-7.5 sm:gap-10 xl:-mt-0 xl:justify-end 3xl:gap-14 5xl:gap-20">
                    <h6 className="flex flex-col whitespace-nowrap text-2xl font-bold leading-160 text-secondary-foreground">
                      Clients:
                      <span className="text-lg font-normal">{client}</span>
                    </h6>

                    <h6 className="hidden flex-col whitespace-nowrap text-2xl font-bold leading-160 text-secondary-foreground sm:flex">
                      Area:
                      <span className="text-lg font-normal">{area}</span>
                    </h6>
                    <h6 className="hidden flex-col whitespace-nowrap text-2xl font-bold leading-160 text-secondary-foreground sm:flex">
                      Project year:
                      <span className="text-lg font-normal">{project_year}</span>
                    </h6>
                    <h6 className="flex flex-col whitespace-nowrap text-2xl font-bold leading-160 text-secondary-foreground">
                      Project type:
                      <span className="text-lg font-normal">{project_type}</span>
                    </h6>
                    <Link href={"/project-archive"} className="hidden 4xl:block">
                      <ButtonOutline className="whitespace-nowrap border-secondary px-3 text-secondary-foreground hover:border-primary sm:px-10">
                        View Gallery
                      </ButtonOutline>
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
        <div className="flex flex-col items-center justify-center gap-5 xl:flex-row xl:items-end xl:justify-start">
          <div
            className={cn(
              `project-pagination relative z-[1] mt-[-100px] w-full max-w-[500px] bg-primary px-7 py-16 xl:mt-[-271px] xl:px-10 xl:pb-[150px] xl:pt-25 3xl:max-w-[673px] ${bg_muted}`,
            )}>
            {" "}
          </div>
          <div className="flex items-end gap-2 sm:gap-5">
            <div onClick={() => swiperRef.current?.slidePrev()}>
              <ButtonFill
                className={
                  "h-[75px] w-[75px] rotate-180 border-secondary px-3 text-primary-foreground after:bg-secondary hover:border-primary hover:bg-primary hover:text-secondary sm:px-3"
                }>
                <RightArrow width={"35"} height={"22"} />
              </ButtonFill>
            </div>
            <div onClick={() => swiperRef.current?.slidePrev()}>
              <ButtonFill
                className={cn(
                  `h-[75px] px-3 after:left-0 hover:border-primary sm:px-10 after:${bg_muted}`,
                )}>
                Next Project <RightArrow width={"35"} height={"22"} />
              </ButtonFill>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSlider;
