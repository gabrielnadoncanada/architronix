import React from "react";
import Image from "next/image";
import Link from "next/link";
import { staticBluarDataUrl } from "@/lib/staticBluarDataUrl";
const ProjectCardThree = ({ project_name, img }) => {
  return (
    <div className="hover-underline relative">
      <Image
        src={img}
        loading="lazy"
        placeholder="blur"
        blurDataURL={staticBluarDataUrl}
        alt="portfolio_1"
      />
      <div className="absolute bottom-0 left-0 flex h-full w-full items-end bg-white-liner px-7.5 pb-6">
        <Link href={"/project-single"}>
          <span className="text-2xl font-bold sm:text-3xl md:text-4xl">{project_name}</span>
        </Link>
      </div>
    </div>
  );
};

export default ProjectCardThree;
