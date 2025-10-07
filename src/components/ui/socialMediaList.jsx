import Link from "next/link";
import React from "react";
import { socialMediaData } from "@/lib/fackData/socialMediaData";

const SocialMediaList = () => {
  return (
    <ul className="flex items-center gap-7.5">
      {socialMediaData.map(({ id, shortName, url }) => (
        <li key={id}>
          <Link
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={`hover-underline relative text-lg font-semibold ${
              id !== socialMediaData.length
                ? 'after:contents-[""] after:absolute after:right-[-15px] after:top-1/2 after:h-[20px] after:w-[1px] after:-translate-y-1/2 after:rotate-[22deg] after:bg-black'
                : ""
            }`}>
            <span>{shortName}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default SocialMediaList;
