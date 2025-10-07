import React from "react";
import Image from "next/image";
import SectionTitle from "../../ui/sectionTitle";
import about_bg from "@/assets/images/about-image-2.jpg";
import SectionSidebarImg from "@/components/ui/sectionSidebarImg";

const AboutTwo = ({ data }) => {
  return (
    <section>
      <div className="container-fluid">
        <SectionTitle
          sectionName={"About Us"}
          sectionTitle={"Our Artistic Journey"}
          sectionDesc={"Unveiling the Passion, Vision, and Expertise Behind Our Designs"}
        />
        <div className={`mb-0 mt-[540px] bg-primary md:mt-44 lg:mt-25 xl:mb-20 xl:mt-[220px]`}>
          <div className="container">
            <div className="flex flex-col items-center justify-between gap-[66px] lg:flex-row">
              <div className="-mb-25 -mt-[470px] md:-mt-25">
                <SectionSidebarImg img={about_bg} section_name={"about-bg"} />
              </div>
              <div className="max-w-[533px] pb-10 pt-20 lg:pb-0 lg:pt-0">
                <h2 className="mb-14 max-w-[400px] text-3xl font-bold leading-120 text-secondary-foreground 2sm:text-4xl">
                  {data.title}
                </h2>
                <p className="text-secondary-foreground">
                  {data.description[0]}
                </p>
                <p className="mt-7 text-secondary-foreground">
                  {data.description[1]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTwo;
