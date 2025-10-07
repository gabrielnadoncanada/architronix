import { cn } from "@/lib/utils";
import React from "react";

const ButtonOutline2 = ({ children, className, ...props }) => {
  return (
    <button
      {...props}
      className={cn(
        `relative flex items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap border-2 border-primary px-10 py-3 text-xl font-bold transition-all duration-500 after:absolute after:bottom-0 after:left-0 after:top-0 after:z-[-1] after:w-0 after:bg-primary after:transition-all after:duration-500 hover:bg-primary hover:text-white hover:after:w-full sm:py-[15px] sm:text-2xl ${className}`,
      )}>
      {children}
    </button>
  );
};

export default ButtonOutline2;
