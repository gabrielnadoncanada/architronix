"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import RightArrow from "@/assets/icons/rightArrow";
import ButtonFill from "../buttons/buttonFill";
import Link from "next/link";
import { staticBluarDataUrl } from "@/lib/staticBluarDataUrl";

const ProjectCardOne = ({
  order,
  position,
  project_year,
  project_desc,
  project_img,
  location,
  project_type,
  project_name,
  link,
  imageVariants,
  cardVariants,
}) => {
  return (
    <div className="relative mx-auto w-full overflow-hidden xl:max-w-[95%]">
      <div className="container">
        <div className="flex flex-col items-center pb-25 lg:flex-row lg:pb-[170px]">
          <div className={`${order} lg:w-1/2`}>
            <div
              className={`${position} h-full max-h-[700px] w-full max-w-[800px] xl:max-w-[1100px]`}>
              <motion.div
                initial="offscreen"
                whileInView="onscreen"
                variants={imageVariants}
                viewport={{ once: true, amount: 0 }}>
                <Image
                  src={project_img}
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={staticBluarDataUrl}
                  alt="project-img-1"
                  width={"auto"}
                  height={"auto"}
                  className="h-full"
                />
              </motion.div>
            </div>
          </div>
          <motion.div
            initial="offscreen"
            whileInView="onscreen"
            variants={cardVariants}
            viewport={{ once: true, amount: 0 }}
            className="relative z-[1] lg:mt-[187px] lg:w-1/2">
            <div className={`bg-primary px-8 pb-7 pt-10 xl:px-16 xl:pb-[58px] xl:pt-[78px]`}>
              <h3 className="pb-10 text-4xl font-extrabold leading-120 text-secondary-foreground md:text-[40px] xl:text-5xl">
                {project_name}
              </h3>
              <p className="mb-7 text-secondary-foreground">{project_desc}</p>
              <ul className="mb-9">
                <li className="mb-[6px] flex items-center">
                  <span className="inline-block min-w-32 font-extrabold text-secondary-foreground">
                    Year:
                  </span>
                  <span className="font-medium text-secondary-foreground">{project_year}</span>
                </li>
                <li className="mb-[6px] flex items-center">
                  <span className="inline-block min-w-32 font-extrabold text-secondary-foreground">
                    Category:
                  </span>
                  <span className="font-medium text-secondary-foreground">{project_type}</span>
                </li>
                <li className="mb-[6px] flex items-center">
                  <span className="inline-block min-w-32 font-extrabold text-secondary-foreground">
                    Location
                  </span>
                  <span className="font-medium text-secondary-foreground">{location}</span>
                </li>
              </ul>
              <Link href={link}>
                <ButtonFill
                  className={
                    "border-secondary text-primary-foreground after:left-0 after:bg-secondary hover:text-secondary-foreground"
                  }>
                  View Project <RightArrow width={"35"} height={"22"} />
                </ButtonFill>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCardOne;
