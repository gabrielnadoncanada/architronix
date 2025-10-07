import { cn } from "@/lib/utils";
import React from "react";

const TextAreaFiled = ({ placeholder, className, ...props }) => {
  return (
    <textarea
      {...props}
      placeholder={placeholder}
      required
      className={cn(
        `w-full border-[2px] border-primary bg-transparent px-[15px] py-[14px] outline-none ${className} `,
      )}
    />
  );
};

export default TextAreaFiled;
