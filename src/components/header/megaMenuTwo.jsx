import Image from "next/image";
import Link from "next/link";
import ButtonFill from "../ui/buttons/buttonFill";
import { staticBluarDataUrl } from "@/lib/staticBluarDataUrl";

const MegaMenuTwo = ({ dropDownList }) => {
  return (
    <div className="absolute left-1/2 z-50 flex max-h-0 w-full max-w-[670px] -translate-x-1/2 overflow-hidden bg-muted transition-all duration-500 group-hover:max-h-[450px]">
      <div className="flex flex-wrap justify-between">
        {dropDownList.map(({ menus, id }) => {
          return (
            <ul
              key={id}
              className='after:contents-[""] relative w-1/2 after:absolute after:right-0 after:top-0 after:h-full after:w-[2px] after:bg-primary_rgba last:w-full'>
              {menus.map(({ id, path, name, desc, img }) => {
                return (
                  <li key={id}>
                    {img ? (
                      <div className="relative mt-12.5">
                        <Image
                          src={img}
                          alt={name}
                          loading="lazy"
                          placeholder="blur"
                          blurDataURL={staticBluarDataUrl}
                          className="h-full w-full"
                        />
                        <div className="absolute top-0 flex h-full w-full items-center justify-between px-[25px]">
                          <p className="max-w-[265px] text-2xl font-extrabold leading-[123%] text-secondary-foreground">
                            {name}
                          </p>
                          <Link href={path}>
                            <ButtonFill className="border-secondary text-primary-foreground after:bg-secondary hover:text-secondary-foreground">
                              {desc}
                            </ButtonFill>
                          </Link>
                        </div>
                      </div>
                    ) : (
                      <div className="px-6 pt-7.5">
                        <Link
                          href={path}
                          className='after:contents-[""] relative inline-block text-lg font-bold text-secondary-foreground after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-secondary after:transition-all after:duration-700 after:hover:w-full'>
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
    </div>
  );
};

export default MegaMenuTwo;
