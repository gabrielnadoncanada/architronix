import { cn } from "@/lib/utils";

const InputFiled = ({ placeholderc, type, className, ...props }) => {
  return (
    <input
      {...props}
      type={type}
      placeholder={placeholderc}
      name={type}
      required
      className={cn(
        `w-full border-[2px] border-primary bg-transparent px-[15px] py-[14px] outline-none ${className} `,
      )}
    />
  );
};

export default InputFiled;
