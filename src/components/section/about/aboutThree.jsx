"use client";
import Image from "next/image";
import SectionTitle from "../../ui/sectionTitle";
import about_bg from "@/assets/images/about-image-2.jpg";
import { useInView } from "react-intersection-observer";
import SectionSidebarImg from "@/components/ui/sectionSidebarImg";
const AboutThree = ({ data }) => {
  const { ref, inView, entry } = useInView({
    threshold: 0.0,
    triggerOnce: true,
  });
  return (
    <section className="pt-20">
      <div className="container-fluid">
        <SectionTitle
          sectionName={"About Us"}
          sectionTitle={"Our Artistic Journey"}
          sectionDesc={"Unveiling the Passion, Vision, and Expertise Behind Our Designs"}
        />
        <div className={`mt-[520px] bg-primary md:mt-44 lg:mt-25 2xl:mt-[220px]`}>
          <div className="container">
            <div className="flex flex-col items-center justify-between gap-[66px] lg:flex-row">
              <div className="-mt-[470px] md:mt-4 2xl:-mt-25">
                <SectionSidebarImg img={about_bg} section_name={"about-bg"} />
              </div>
              <div className="max-w-[650px] pb-10 lg:pb-0">
                <h2 className="max-w-[500px] text-[40px] font-bold leading-120 text-secondary-foreground lg:text-5xl">
                  Crafting Your Vision: Our Design Process
                </h2>
                <ul className="pt-10">
                  {data.map(({ id, item, item_desc }) => {
                    return (
                      <li key={id} className="justify-between gap-10 pb-10 last:pb-0 lg:flex">
                        <svg
                          ref={ref}
                          strokeWidth="1"
                          className={`relative -top-1 left-0 mb-3 inline-block h-[65px] w-[250px] text-5xl font-extrabold leading-120 lg:mb-0 xl:text-6xl 2xl:w-20 ${inView ? "stroke-dasharray-1000 stroke-dashoffset-1000 animate-text-line-animation stroke-secondary" : "fill-transparent stroke-secondary"} `}>
                          <text x="0%" dominantBaseline="middle" y="70%">
                            {id}
                          </text>
                        </svg>
                        <div className="max-w-[520px]">
                          <h4 className="pb-1.5 text-3xl font-bold leading-135 text-secondary-foreground 2sm:text-4xl">
                            {item}
                          </h4>
                          <p className="text-lg font-normal text-secondary-foreground">
                            {item_desc}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutThree;
