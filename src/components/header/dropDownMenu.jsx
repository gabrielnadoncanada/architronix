import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";

const DropDownMenu = ({ dropDownList, bgColor, parentId }) => {
  return (
    <div
      className={cn(
        `absolute z-50 flex max-h-0 overflow-hidden bg-primary py-0 transition-all duration-500 group-hover:max-h-[300px] group-hover:py-5 ${bgColor}`,
      )}>
      <ul className="min-w-60 px-6">
        {dropDownList.slice(0, 7).map(({ id, name, path }) => {
          return (
            <li key={id} className="leading-10">
              <Link
                href={path}
                data-id={parentId}
                className='dropdown-item after:contents-[""] relative inline-block text-xl font-medium text-secondary-foreground after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-secondary after:transition-all after:duration-700 after:hover:w-full'>
                {name}
              </Link>
            </li>
          );
        })}
      </ul>

      {dropDownList.length > 7 && (
        <ul className='after:contents-[""] relative min-w-52 px-6 after:absolute after:-left-5 after:top-0 after:h-full after:w-[2px] after:bg-primary_rgba'>
          {dropDownList.slice(7, 15).map(({ id, name, path }) => {
            return (
              <li key={id} className="leading-10">
                <Link
                  href={path}
                  data-id={parentId}
                  className='dropdown-item after:contents-[""] relative inline-block text-xl font-medium text-secondary-foreground after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-secondary after:transition-all after:duration-700 after:hover:w-full'>
                  {name}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default DropDownMenu;
