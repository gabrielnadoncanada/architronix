import React from "react";
import Image from "next/image";
import Link from "next/link";
import SectionSidebarImg from "../sectionSidebarImg";
const TeamCardTwo = ({ img, name, link, position, desc }) => {
  return (
    <div className="flex flex-col items-center gap-[34px] lg:flex-row">
      <Link href={link} className="h-full w-full lg:min-w-52">
        <SectionSidebarImg img={img} section_name={"team"} className={"h-full w-full"} />
      </Link>
      <div>
        <Link
          href={link}
          className="hover-underline text-2xl font-bold leading-160 text-primary-foreground">
          <span>{name}</span>
        </Link>
        <p className="font-bold text-primary-foreground">{position}</p>
        <p className="mt-[18px] text-primary-foreground">{desc}</p>
      </div>
    </div>
  );
};

export default TeamCardTwo;
