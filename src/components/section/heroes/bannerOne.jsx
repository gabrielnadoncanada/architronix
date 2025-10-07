"use client";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import { cn } from "@/lib/utils";
import ButtonFill from "@/components/ui/buttons/buttonFill";
import { useRef } from "react";
import RightArrow from "@/assets/icons/rightArrow";

const BannerOne = ({ data, text_muted, bg_muted }) => {
  const swiperRef = useRef();

  const pagination = {
    clickable: true,
    el: ".hero-pagination",
    renderBullet: function (index, className) {
      return `
      <span class='${className} flex leading-120'>
         <span class='inline-block mr-2 lg:text-5xl text-3xl font-extrabold text-transparent webkit-text-stroke-width-1 webkit-text-stroke-primary active-blut'>0${index + 1}</span>
         <span class='title md:text-lg text-sm font-semibold text-primary-foreground hidden sm:block sm:max-w-56 max-w-48'> ${data[index].title}</span>
      </span>`;
    },
  };

  return (
    <section className="banner-one relative">
      <Swiper
        spaceBetween={0}
        slidesPerView={1}
        pagination={pagination}
        loop={true}
        onBeforeInit={(swiper) => {
          swiperRef.current = swiper;
        }}
        speed={500}
        autoplay={{
          delay: 4000,
        }}
        modules={[Pagination, Navigation, Autoplay]}>
        {data.map(({ id, banner_img, heading_one, heading_two }) => {
          return (
            <SwiperSlide key={id} className="relative">
              <div
                className="bg-cover bg-no-repeat"
                style={{ backgroundImage: `url(${banner_img.src})` }}>
                <div className="container">
                  <div className="pb-[250px] pt-[150px] xl:pt-[200px]">
                    <div>
                      <h1 className="relative text-5xl font-extrabold leading-[100%] xm:text-7xl sm:text-[100px] 2sm:text-[130px] lg:text-[170px] xl:text-[200px]">
                        <span
                          className={cn(
                            `animate-fill text-primary-foreground after:${bg_muted} ${text_muted}`,
                          )}>
                          {" "}
                          {heading_one}{" "}
                        </span>
                        <svg
                          strokeWidth="2"
                          className="stroke-dasharray-1000 stroke-dashoffset-1000 h-25 w-full animate-text-line-animation stroke-primary 2sm:h-[200px]">
                          <text x="0%" dominantBaseline="middle" y="70%">
                            {heading_two}
                          </text>
                        </svg>
                      </h1>
                      <Link href={"/project-archive"} className="mt-10 inline-block">
                        <ButtonFill
                          className={cn(
                            `px-4 after:left-0 after:z-[1] sm:px-10 after:${bg_muted} `,
                          )}>
                          {" "}
                          <span className="relative z-10">Explore Our Portfolio</span>{" "}
                        </ButtonFill>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
        <div className="absolute bottom-0 right-0 z-40 flex justify-between">
          <div className="hero-pagination bg-[rgba(210, 224, 217, 0.27)] flex max-w-[800px] gap-5 px-2 py-10 backdrop-blur-md sm:px-5 xl:gap-8 xl:px-9 xl:py-[61px]"></div>
          {/* ------- Next and prev arrow */}
          <div className="flex h-[136px] min-w-17.5 flex-col sm:w-[90px] xl:h-[181px]">
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className={cn(
                `bg-primary ${bg_muted} flex h-1/2 items-center justify-center text-secondary-foreground`,
              )}>
              {" "}
              <RightArrow width={"35"} height={"22"} />{" "}
            </button>
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className={cn(
                `flex h-1/2 rotate-180 items-center justify-center bg-secondary text-primary-foreground`,
              )}>
              {" "}
              <RightArrow width={"35"} height={"22"} />{" "}
            </button>
          </div>
          {/* ------- Next and prev arrow */}
        </div>
      </Swiper>
    </section>
  );
};

export default BannerOne;
