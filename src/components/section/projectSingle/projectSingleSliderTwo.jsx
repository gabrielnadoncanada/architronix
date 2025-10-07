"use client";
import React, { useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, FreeMode } from "swiper/modules";
import "swiper/css";

import project_img_1 from "@/assets/images/project-gallery-1.jpg";
import project_img_2 from "@/assets/images/project-gallery-2.jpg";
import project_img_3 from "@/assets/images/project-gallery-3.jpg";
import project_img_4 from "@/assets/images/project-gallery-4.jpg";
import project_img_5 from "@/assets/images/project-gallery-5.jpg";
import project_img_6 from "@/assets/images/project-gallery-6.jpg";
import RightArrow from "@/assets/icons/rightArrow";
import ButtonFill from "@/components/ui/buttons/buttonFill";
import { staticBluarDataUrl } from "@/lib/staticBluarDataUrl";

const projectImg = [
  {
    id: 1,
    img: project_img_1,
  },
  {
    id: 2,
    img: project_img_2,
  },
  {
    id: 3,
    img: project_img_3,
  },
  {
    id: 4,
    img: project_img_4,
  },
  {
    id: 5,
    img: project_img_5,
  },
  {
    id: 6,
    img: project_img_6,
  },
  {
    id: 7,
    img: project_img_1,
  },
  {
    id: 8,
    img: project_img_2,
  },
  {
    id: 9,
    img: project_img_3,
  },
];
const ProjectSingleSliderTwo = () => {
  const swiperRef = useRef();
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <div className="container">
      <div className="relative">
        <Swiper
          slidesPerView={1}
          loop
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
          thumbs={thumbsSwiper ? { swiper: thumbsSwiper } : null}
          modules={[FreeMode, Navigation, Thumbs]}
          className="">
          {projectImg?.map(({ id, img }) => {
            return (
              <SwiperSlide key={id}>
                <Image
                  src={img}
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={staticBluarDataUrl}
                  alt="img"
                  className="h-full max-h-[720px] w-full"
                />
              </SwiperSlide>
            );
          })}
        </Swiper>
        <div className="absolute top-1/2 z-10 flex w-full -translate-y-1/2 items-center justify-between gap-5">
          <div onClick={() => swiperRef.current?.slidePrev()}>
            <ButtonFill className="h-10 w-10 rotate-180 border-secondary px-1.5 text-primary-foreground after:bg-secondary hover:border-primary hover:bg-primary hover:text-secondary-foreground 2sm:h-[90px] 2sm:w-[90px] 2sm:px-6">
              <RightArrow width={"35"} height={"22"} />
            </ButtonFill>
          </div>
          <div onClick={() => swiperRef.current?.slideNext()}>
            <ButtonFill className="h-10 w-10 border-secondary px-1.5 text-primary-foreground after:bg-secondary hover:border-primary hover:bg-primary hover:text-secondary-foreground 2sm:h-[90px] 2sm:w-[90px] 2sm:px-6">
              <RightArrow width={"35"} height={"22"} />
            </ButtonFill>
          </div>
        </div>
      </div>
      <Swiper
        onSwiper={setThumbsSwiper}
        loop={true}
        spaceBetween={27}
        speed={500}
        breakpoints={{
          300: {
            slidesPerView: 2,
            spaceBetween: 10,
          },
          750: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
          1320: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
        }}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Navigation, Thumbs]}
        className="mt-[35px]">
        {projectImg?.map(({ id, img }) => {
          return (
            <SwiperSlide key={id}>
              <Image
                src={img}
                loading="lazy"
                placeholder="blur"
                blurDataURL={staticBluarDataUrl}
                alt="img"
                className="h-full max-h-[100px] min-h-[100px] w-full lg:min-h-[250px]"
              />
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default ProjectSingleSliderTwo;
