import React from "react";
import RightArrow from "@/assets/icons/rightArrow";
import ButtonFill from "../ui/buttons/buttonFill";
import Link from "next/link";

const Feedback = ({ data }) => {
  return (
    <section className="container py-20">
      <div
        className="flex flex-col items-start justify-between bg-cover bg-no-repeat pb-[69px] pl-10 pr-10 pt-20 2sm:pr-24 md:flex-row md:items-end lg:pl-[148px] lg:pr-[133px] lg:pt-[117px]"
        style={{ backgroundImage: `url(${data.backgroundImage.src})` }}>
        <h1 className="max-w-[600px] font-extrabold leading-110 text-secondary-foreground [font-size:_clamp(48px,7vw,130px)]">
          {data.title}
        </h1>
        <Link href={data.buttonLink}>
          <ButtonFill
            className={
              "mt-6 border-secondary text-primary-foreground after:left-0 after:bg-secondary hover:text-secondary-foreground md:mt-0"
            }>
            {" "}
            {data.buttonText} <RightArrow width={"35"} height={"22"} />{" "}
          </ButtonFill>
        </Link>
      </div>
    </section>
  );
};

export default Feedback;
