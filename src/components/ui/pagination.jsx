import React from "react";
import RightArrow from "@/assets/icons/rightArrow";
import DotIcon from "@/assets/icons/dotIcon";
import ButtonFill from "./buttons/buttonFill";

const Pagination = () => {
  return (
    <div className="container">
      <ul className="flex justify-center">
        <li className="mr-1 2sm:mr-[22px]">
          <ButtonFill
            className={
              "h-[75px] rotate-180 border-secondary px-3 py-[23px] text-primary-foreground after:left-0 after:bg-secondary hover:border-primary 2sm:px-6"
            }>
            <RightArrow width={"35"} height={"22"} />
          </ButtonFill>
        </li>
        <li className="flex h-[75px] w-[74px] cursor-pointer items-center justify-center border-[2px] border-r-0 border-primary bg-primary font-semibold text-secondary-foreground transition-all duration-500 hover:bg-primary hover:text-secondary-foreground">
          01
        </li>
        <li className="flex h-[75px] w-[74px] cursor-pointer items-center justify-center border-[2px] border-r-0 border-primary font-semibold transition-all duration-500 hover:bg-primary hover:text-secondary-foreground">
          02
        </li>
        <li className="flex h-[75px] w-[74px] cursor-pointer items-center justify-center border-[2px] border-primary font-semibold transition-all duration-500 hover:bg-primary hover:text-secondary-foreground">
          03
        </li>
        <li className="flex h-[75px] w-[74px] items-end justify-center pb-2">
          {" "}
          <DotIcon />{" "}
        </li>
        <li className="flex h-[75px] w-[74px] cursor-pointer items-center justify-center border-[2px] border-primary font-semibold transition-all duration-500 hover:bg-primary hover:text-secondary-foreground">
          39
        </li>
        <li className="ml-1 2sm:ml-[22px]">
          <ButtonFill
            className={"h-[75px] px-4 py-[18px] after:left-0 hover:border-primary 2sm:px-10"}>
            {" "}
            <span className="hidden sm:block">Next</span> <RightArrow width={"35"} height={"22"} />
          </ButtonFill>
        </li>
      </ul>
    </div>
  );
};

export default Pagination;
