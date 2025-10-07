"use client";
import Image from "next/image";
import Link from "next/link";
import hero_2 from "@/assets/images/hero-2.jpg";
import hero_3 from "@/assets/images/hero-3.jpg";
import hero_vector from "@/assets/images/hero-vector-bg.png";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import "swiper/css";

import hero_5 from "@/assets/images/hero-5.jpg";
import hero_6 from "@/assets/images/hero-6.jpg";
import hero_7 from "@/assets/images/hero-7.jpg";
import hero_8 from "@/assets/images/hero-8.jpg";
import ButtonFill from "@/components/ui/buttons/buttonFill";
import ButtonOutline from "@/components/ui/buttons/buttonOutline";
import { useRef } from "react";
import RightArrow from "@/assets/icons/rightArrow";
import { staticBluarDataUrl } from "@/lib/staticBluarDataUrl";
const BannerTwo = ({ data, bottomData }) => {
  const swiperRef = useRef();
  const pagination = {
    clickable: true,
    el: ".hero-pagination",
    renderBullet: function (index, className) {
      return `<span class='${className} text-white translate-y-16 opacity-0 absolute h-0 leading-[90%] [font-size:_clamp(60px,10vw,150px)] font-extrabold lg:text-right'>${data[index].title}</span>`;
    },
  };
  return (
    <section className="banner-two">
      <div className="grid grid-cols-2">
        {/* --------- Banner left side */}
        <div
          className="bg-primary bg-cover bg-right bg-no-repeat pb-[148px] pt-[136px]"
          style={{ backgroundImage: `url(${hero_vector.src})` }}>
          <div className="relative z-10 px-3 md:px-0">
            <div className="hero-pagination flex"></div>
            <div className="mt-5 flex flex-col justify-end gap-5 pr-3 lg:mt-10 lg:flex-row lg:items-end xl:pr-10">
              <Link href={"/about-us"} className="mt-10 inline-block">
                <ButtonOutline
                  className={
                    "border-secondary px-[35px] py-2.5 text-secondary-foreground after:left-0 after:bg-secondary hover:text-primary sm:py-2.5"
                  }>
                  <span className="text-base">Who we are</span>
                </ButtonOutline>
              </Link>
              <Link href={"/project-archive"} className="mt-2 inline-block lg:mt-10">
                <ButtonFill
                  className={
                    "border-secondary px-[35px] py-2.5 text-primary-foreground after:bg-secondary hover:text-secondary-foreground sm:py-2.5"
                  }>
                  <span className="text-base">View Projects</span>
                </ButtonFill>
              </Link>
            </div>
          </div>
        </div>
        {/* ------- Banner right side */}
        <div>
          <Swiper
            spaceBetween={0}
            slidesPerView={1}
            pagination={pagination}
            onBeforeInit={(swiper) => {
              swiperRef.current = swiper;
            }}
            autoplay={{
              delay: 4000,
            }}
            loop={true}
            modules={[Pagination, Navigation, Autoplay]}
            className="h-full">
            {data.map(({ id, banner_img, heading }) => {
              return (
                <SwiperSlide key={id} className="relative">
                  <Image
                    src={banner_img}
                    loading="lazy"
                    placeholder="blur"
                    width={"auto"}
                    height={"auto"}
                    alt="bg image"
                    className="h-full object-cover"
                  />
                </SwiperSlide>
              );
            })}
            <div className="absolute bottom-0 right-0 z-40 flex justify-between">
              {/* ------- Next and prev arrow */}
              <div className="flex h-[136px] w-[70px] flex-col sm:w-[90px] xl:h-[181px]">
                <button
                  onClick={() => swiperRef.current?.slideNext()}
                  className={`flex h-1/2 items-center justify-center bg-primary text-secondary-foreground`}>
                  {" "}
                  <RightArrow width={"35"} height={"22"} />{" "}
                </button>
                <button
                  onClick={() => swiperRef.current?.slidePrev()}
                  className={`flex h-1/2 rotate-180 items-center justify-center bg-secondary text-primary-foreground`}>
                  {" "}
                  <RightArrow width={"35"} height={"22"} />{" "}
                </button>
              </div>
              {/* ------- Next and prev arrow */}
            </div>
          </Swiper>
        </div>
      </div>
      {/* ---------- banner bottom  */}
      <div className="grid 2sm:grid-cols-2 lg:grid-cols-3">
        {bottomData.map(({ id, banner_img, title }) => {
          return (
            <div
              key={id}
              className='after:contents-[""] relative overflow-hidden after:absolute after:bottom-0 after:left-0 after:h-full after:w-full after:bg-overlay'>
              <Image
                src={banner_img}
                loading="lazy"
                placeholder="blur"
                blurDataURL={staticBluarDataUrl}
                alt="banner-bottom-bg"
                width={780}
                height={408}
              />
              <h4 className="absolute left-3 top-1/2 z-10 -translate-y-1/2 text-5xl font-extrabold leading-120 text-background sm:left-7 md:left-9 md:text-6xl xl:left-12.5 2xl:text-[82px]">
                {title}
              </h4>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default BannerTwo;
