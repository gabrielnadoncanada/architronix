import { cn } from "@/lib/utils";
import React from "react";

const Title = ({ title_text, className }) => {
  return (
    <h3
      className={cn(
        `mb-7.5 text-[30px] font-bold leading-135 text-primary-foreground 2sm:text-4xl ${className}`,
      )}>
      {title_text}
    </h3>
  );
};

export default Title;
