import Image from "next/image";
import bg_banner from "@/assets/images/project-hero-image.jpg";
import project_img_1 from "@/assets/images/project-image-1.jpg";
import project_img_2 from "@/assets/images/project-image-2.jpg";
import RightArrow from "@/assets/icons/rightArrow";
import ProjectSingleSliderOne from "@/components/section/projectSingle/projectSingleSliderOne";
import Paragraph from "@/components/section/projectSingle/paragraph";
import ProjectSingleSliderTwo from "@/components/section/projectSingle/projectSingleSliderTwo";
import TeamTwo from "@/components/section/team/teamTwo";
import Feedback from "@/components/section/feedback";
import ButtonOutline from "@/components/ui/buttons/buttonOutline";
import Title from "@/components/ui/title";

export const metadata = {
  title: "Architronix -- Project Single",
  description: "Architronix is a next js and tailwind css website",
};

const ProjectSingle = () => {
  return (
    <>
      <section className="blog-single">
        <div>
          <Image src={bg_banner} loading="lazy" placeholder="blur" alt="img" />
          <div className="container mt-20 sm:mt-30 2sm:mt-[156px]">
            <div className="grid gap-[38px] lg:grid-cols-[65%_auto]">
              <div className="relative ml-5 after:absolute after:-left-5 after:top-1/2 after:h-[120%] after:w-[1px] after:-translate-y-1/2 after:bg-primary sm:ml-12.5 sm:after:-left-12.5 sm:after:h-[130%]">
                <h1 className="font-extrabold leading-110 text-primary-foreground [font-size:_clamp(48px,7vw,130px)]">
                  A dream villa
                </h1>
                <span className="inline-block h-[1px] w-[300px] bg-primary"></span>
                <p className="mt-[18px] text-2xl !leading-160 text-primary-foreground sm:text-3xl 2sm:text-4xl">
                  The design of this apartment facing Ipanema beach, in Rio de Janeiro, was designed
                  for a couple with two young children, who wanted a space to accompany their
                  daughters' growth and also environments with privacy for home office work.
                </p>
              </div>
              <div className="bg-primary px-5 py-15 sm:px-[38px] lg:-mt-[410px]">
                <Title
                  title_text={"Elegant Urban Oasis"}
                  className={"mb-0 text-secondary-foreground"}
                />
                <ul className="flex flex-row flex-wrap gap-x-7 gap-y-[52px] pb-7.5 pt-[75px] lg:flex-col lg:flex-nowrap lg:gap-x-0">
                  <li>
                    <strong className="mb-1.5 block text-2xl text-secondary-foreground">
                      Clients:
                    </strong>
                    <span className="block text-secondary-foreground">Sogeprom</span>
                  </li>
                  <li>
                    <strong className="mb-1.5 block text-2xl text-secondary-foreground">
                      Area:
                    </strong>
                    <span className="block text-secondary-foreground">891 m²</span>
                  </li>
                  <li>
                    <strong className="mb-1.5 block text-2xl text-secondary-foreground">
                      Project year:
                    </strong>
                    <span className="block text-secondary-foreground">Sogeprom</span>
                  </li>
                  <li>
                    <strong className="mb-1.5 block text-2xl text-secondary-foreground">
                      Project type:
                    </strong>
                    <span className="block text-secondary-foreground">Sogeprom</span>
                  </li>
                  <li>
                    <strong className="mb-1.5 block text-2xl text-secondary-foreground">
                      Location:
                    </strong>
                    <span className="block text-secondary-foreground">Sogeprom</span>
                  </li>
                  <li>
                    <strong className="mb-1.5 block text-2xl text-secondary-foreground">
                      Team:
                    </strong>
                    <span className="block text-secondary-foreground">
                      Russell Otten, Gabriel Ranieri, Raissa Furlan, Maria Pereira
                    </span>
                  </li>
                </ul>
                <ButtonOutline
                  className={
                    "whitespace-nowrap border-secondary text-secondary-foreground hover:bg-secondary hover:text-primary-foreground"
                  }>
                  Technical Sheet{" "}
                  <span className="rotate-90">
                    <RightArrow height={"25"} width={"22"} />
                  </span>
                </ButtonOutline>
              </div>
            </div>
          </div>
          <div className="container-fluid mt-30">
            <div className="flex flex-col gap-8 lg:flex-row">
              <Image
                src={project_img_1}
                loading="lazy"
                placeholder="blur"
                width={"auto"}
                height={"auto"}
                alt="img"
                className="h-full w-full"
              />
              <Image
                src={project_img_2}
                loading="lazy"
                placeholder="blur"
                width={"auto"}
                height={"auto"}
                alt="img"
                className="h-full w-full"
              />
            </div>
          </div>
          <Paragraph />
          <ProjectSingleSliderOne />
          <Paragraph />
          <ProjectSingleSliderTwo />
          <Paragraph />
        </div>
      </section>
      <TeamTwo />
      <Feedback />
    </>
  );
};

export default ProjectSingle;
