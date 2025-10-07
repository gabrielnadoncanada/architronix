import { staticBluarDataUrl } from "@/lib/staticBluarDataUrl";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const DemoCard = ({ demo_img, demo_name, link }) => {
  return (
    <div className="relative rounded-lg bg-secondary px-4 pb-[70px] pt-10 transition-all duration-700 hover:-translate-y-4">
      <div className="absolute top-5 flex gap-2">
        <span className="block h-[9px] w-[9px] rounded-full bg-primary"></span>
        <span className="block h-[9px] w-[9px] rounded-full bg-primary"></span>
        <span className="block h-[9px] w-[9px] rounded-full bg-primary"></span>
      </div>
      <Link href={link}>
        <Image
          src={demo_img}
          alt={demo_name}
          loading="lazy"
          placeholder="blur"
          blurDataURL={staticBluarDataUrl}
          className="rounded-lg"
        />
        <p className="absolute bottom-[22px] left-1/2 -translate-x-1/2 text-center text-[22px] font-extrabold">
          {demo_name}
        </p>
      </Link>
    </div>
  );
};

export default DemoCard;
