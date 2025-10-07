import React from "react";
import SwiperNavigation from "./swiperNavigation";

const ProgressAndNatigation = () => {
  return (
    <div className="mt-10 sm:mt-17.5">
      <div className="relative flex items-center justify-between">
        <div className="progressbar-pagination h-[1px] w-[70%] bg-[#253b2f33] lg:w-[90%]"></div>
        <SwiperNavigation />
      </div>
    </div>
  );
};

export default ProgressAndNatigation;
