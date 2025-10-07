import { cn } from "@/lib/utils";
import React from "react";

const ButtonFill = ({ children, className, ...props }) => {
  return (
    <button
      {...props}
      className={cn(
        `relative z-10 flex items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap border-2 border-primary px-10 py-3 text-xl font-bold text-secondary-foreground transition-all duration-500 after:absolute after:bottom-0 after:right-0 after:top-0 after:z-[-1] after:w-full after:bg-primary after:transition-all after:duration-500 hover:text-primary-foreground hover:after:w-0 sm:py-[15px] sm:text-2xl ${className}`,
      )}>
      {children}
    </button>
  );
};

export default ButtonFill;
