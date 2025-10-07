"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import RightArrow from "@/assets/icons/rightArrow";
import { staticBluarDataUrl } from "@/lib/staticBluarDataUrl";

const TeamCardOne = ({
  img,
  social_link,
  name,
  position,
  text_muted,
  cardVariants,
  prantCalss,
}) => {
  return (
    <motion.div
      className={cn(`mb-16 ${prantCalss}`)}
      initial="offscreen"
      whileInView="onscreen"
      variants={cardVariants}
      viewport={{ once: true, amount: 0.2 }}>
      <div className="hover-underline group relative">
        <div className="relative">
          <div className="absolute left-1/2 top-1/2 flex h-0 w-0 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-[#D2E0D9CC] opacity-0 transition-all duration-500 group-hover:h-full group-hover:w-full group-hover:opacity-100">
            <ul className="flex items-center gap-7.5">
              {social_link.map(({ id, link, media }) => {
                return (
                  <li key={id}>
                    <Link
                      href={link}
                      className={`after:contents-[""] relative text-lg font-semibold after:absolute after:h-[20px] after:w-[1px] ${id === 4 ? "after:bg-transparent" : "after:bg-black"} relative before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-0 before:bg-black before:transition-all before:duration-500 after:right-[-15px] after:top-1/2 after:-translate-y-1/2 after:rotate-[22deg] hover:before:w-full`}>
                      {media}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <Image
            src={img}
            loading="lazy"
            placeholder="blur"
            blurDataURL={staticBluarDataUrl}
            width={"auto"}
            height={"auto"}
            alt={name}
            className="h-full w-full"
          />
        </div>
        <div className="absolute bottom-[-10%] left-0 min-w-[295px] bg-secondary transition-all duration-500 group-hover:min-w-full">
          <div>
            <span className="absolute top-2 block h-[1px] w-full bg-[#253B2F4D]"></span>
            <span className="absolute bottom-2 block h-[1px] w-full bg-[#253B2F4D]"></span>
            <span className="absolute left-2 block h-full w-[1px] bg-[#253B2F4D]"></span>
            <span className="absolute right-2 block h-full w-[1px] bg-[#253B2F4D]"></span>
          </div>
          <Link
            href={"/team-single"}
            className="flex items-center justify-between px-[27px] pb-[18px] pt-[9px]">
            <label>
              <span
                className={cn(
                  `cursor-pointer text-2xl font-bold leading-160 text-primary-foreground ${text_muted}`,
                )}>
                {name}
              </span>
              <small className={cn(`block text-lg text-primary-foreground ${text_muted}`)}>
                {position}
              </small>
            </label>
            <small className="mt-2.5 flex items-center gap-3 text-primary-foreground opacity-0 transition-all duration-500 group-hover:opacity-100">
              {" "}
              <RightArrow width={"35"} height={"21"} />{" "}
            </small>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default TeamCardOne;
