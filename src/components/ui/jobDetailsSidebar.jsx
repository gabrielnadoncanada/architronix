import React from "react";
import Title from "./title";
import Link from "next/link";
import RightArrow from "@/assets/icons/rightArrow";
import ButtonOutline from "./buttons/buttonOutline";

const jobOverview = [
  {
    id: 1,
  },
];
const JobDetailsSidebar = () => {
  return (
    <div className="sticky top-10 mt-10 bg-primary px-5 py-12.5 sm:px-9 lg:mt-0">
      <Title
        title_text={"Job Overview"}
        className={"mb-11 font-semibold text-secondary-foreground"}
      />
      <ul className="mb-16 flex flex-col gap-y-[34px]">
        <li>
          <strong className="block text-secondary-foreground">Employment type:</strong>
          <span className="block text-secondary-foreground">Full time</span>
        </li>
        <li>
          <strong className="block text-secondary-foreground">Location:</strong>
          <span className="block text-secondary-foreground">USA,California</span>
        </li>
        <li>
          <strong className="block text-secondary-foreground">Experience:</strong>
          <span className="block text-secondary-foreground">5+ years</span>
        </li>
        <li>
          <strong className="block text-secondary-foreground">Qualifications:</strong>
          <span className="block text-secondary-foreground">MCA</span>
        </li>
        <li>
          <strong className="block text-secondary-foreground">Salary Range:</strong>
          <span className="block text-secondary-foreground">$45k -$60k / year</span>
        </li>
        <li>
          <strong className="block text-secondary-foreground">Date posted:</strong>
          <span className="block text-secondary-foreground">28th Feb, 2024</span>
        </li>
        <li>
          <strong className="block text-secondary-foreground">Expiration date:</strong>
          <span className="block text-secondary-foreground">28th Apr, 2024</span>
        </li>
      </ul>
      <Link href={""}>
        <button
          className={
            "relative flex w-full items-center justify-center gap-3 whitespace-nowrap border-2 border-secondary px-10 py-[15px] text-2xl font-bold text-secondary-foreground transition-all duration-500 after:absolute after:left-0 after:right-0 after:top-0 after:z-[-1] after:h-0 after:w-full after:bg-secondary after:transition-all after:duration-500 hover:text-primary-foreground hover:after:h-full hover:after:bg-secondary"
          }>
          Download Brochures{" "}
          <span className="rotate-90">
            <RightArrow height={"25"} width={"22"} />
          </span>
        </button>
      </Link>
    </div>
  );
};

export default JobDetailsSidebar;
