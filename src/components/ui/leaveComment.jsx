import React from "react";
import TextAreaFiled from "./textAreaFiled";
import InputFiled from "./inputFiled";
import ButtonFill from "./buttons/buttonFill";
import RightArrow from "@/assets/icons/rightArrow";

const LeaveComment = () => {
  return (
    <div className="grid pb-20 lg:grid-cols-[auto_32%] lg:gap-16 2xl:grid-cols-[auto_25%] 2xl:gap-[143px]">
      <div>
        <h2 className="pb-7.5 font-bold text-primary-foreground [font-size:_clamp(33px,5vw,48px)]">
          Leave a comment
        </h2>
        <form>
          <TextAreaFiled placeholder={"Write your comment"} className={"mb-7.5 min-h-[225px]"} />
          <div className="flex flex-col gap-4 sm:flex-row">
            <InputFiled placeholderc={"Your name*"} type={"text"} />
            <InputFiled placeholderc={"Your Email*"} type={"email"} />
          </div>
          <div className="mt-7.5 flex justify-end">
            <ButtonFill>
              Submit <RightArrow width={"35"} height={"22"} />{" "}
            </ButtonFill>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LeaveComment;
