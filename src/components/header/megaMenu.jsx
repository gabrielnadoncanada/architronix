import Image from "next/image";
import Link from "next/link";
import React from "react";
import RightArrow from "@/assets/icons/rightArrow";
import ButtonFill from "../ui/buttons/buttonFill";
import { staticBluarDataUrl } from "@/lib/staticBluarDataUrl";

const MegaMenu = ({ dropDownList, parentId }) => {
  return (
    <div className="absolute left-1/2 z-50 flex max-h-0 w-full max-w-[1320px] -translate-x-1/2 overflow-hidden bg-primary transition-all duration-500 group-hover:max-h-[370px]">
      {dropDownList.map(({ menus, id }) => {
        return (
          <ul
            key={id}
            className='after:contents-[""] relative w-full after:absolute after:-right-1 after:top-0 after:h-full after:w-[2px] after:bg-primary_rgba last:after:bg-transparent'>
            {menus.map(({ id, path, name, desc, img }) => {
              return (
                <li key={id}>
                  {img ? (
                    <div className="relative">
                      <Image
                        src={img}
                        alt={name}
                        loading="lazy"
                        placeholder="blur"
                        blurDataURL={staticBluarDataUrl}
                        className="h-full w-full"
                      />
                      <p className="absolute left-6 top-6 text-[34px] font-extrabold leading-[134%] text-secondary-foreground">
                        {name}
                      </p>
                      <Link href={path}>
                        <ButtonFill className="absolute bottom-4 left-6 right-0 w-[83%] border-secondary text-primary-foreground after:bg-secondary hover:text-secondary-foreground">
                          {desc} <RightArrow width={"35"} height={"22"} />
                        </ButtonFill>
                      </Link>
                    </div>
                  ) : (
                    <div className="px-6 pt-7.5">
                      <Link
                        href={path}
                        data-id={parentId}
                        className='dropdown-item after:contents-[""] relative inline-block text-lg font-bold text-secondary-foreground after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-secondary after:transition-all after:duration-700 after:hover:w-full'>
                        {name}
                      </Link>
                      <span className="block text-sm text-secondary_rgba">{desc}</span>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        );
      })}
    </div>
  );
};

export default MegaMenu;
