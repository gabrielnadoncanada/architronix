import Image from "next/image";
import Link from "next/link";
import RightArrow from "@/assets/icons/rightArrow";
import video_thumb from "@/assets/images/video-image.jpg";
import SectionTitle from "../ui/sectionTitle";
import { cn } from "@/lib/utils";
import VideoPlay from "../ui/videoPlay";
import ButtonOutline from "../ui/buttons/buttonOutline";

const VideoPortfolio = ({ text_muted, bg_muted, after_bg_muted }) => {
  return (
    <section className="pt-20">
      <div className="container-fluid">
        <SectionTitle
          sectionName={"Video"}
          sectionTitle={"Visual Design Odyssey"}
          sectionDesc={"Where Imagination Takes Flight, and Excellence Blossoms"}
          bg_muted={bg_muted}
          text_muted={text_muted}
        />
      </div>
      <div className="container-fluid pt-14 2sm:pt-20 lg:pt-30">
        <div
          className={cn(
            `after:contents-[""] relative z-[1] after:absolute after:left-0 after:top-0 after:h-full after:w-full after:max-w-[1320px] after:bg-primary ${after_bg_muted} pb-[110px] pt-[90px]`,
          )}>
          <div className="container relative z-10 flex flex-col justify-between lg:flex-row">
            <div className="w-full lg:max-w-[500px] 2xl:max-w-[637px]">
              <h4 className="text-3xl font-bold leading-135 text-secondary-foreground 2sm:text-4xl">
                Step into the dynamic world of Visual Design Odyssey
              </h4>
              <p className="mt-5 text-secondary-foreground">
                Watch our designs come to life through captivating videos that showcase our
                creativity, innovation, and the transformation of spaces from concept to reality.
              </p>
              <ul className="mt-[35px]">
                <li className="flex items-center gap-[27px] text-secondary-foreground">
                  <RightArrow width={"35"} height={"22"} />{" "}
                  <span className="text-2xl font-bold leading-160 text-secondary-foreground">
                    Initial Vision
                  </span>{" "}
                </li>
                <li className="mt-4 flex items-center gap-[27px] text-secondary-foreground">
                  <RightArrow width={"35"} height={"22"} />{" "}
                  <span className="text-2xl font-bold leading-160 text-secondary-foreground">
                    Collaborative Design
                  </span>{" "}
                </li>
                <li className="mt-4 flex items-center gap-[27px] text-secondary-foreground">
                  <RightArrow width={"35"} height={"22"} />{" "}
                  <span className="text-2xl font-bold leading-160 text-secondary-foreground">
                    Flawless Execution
                  </span>{" "}
                </li>
              </ul>
              <Link href={""} className="mt-[70px] inline-block">
                <ButtonOutline
                  className={
                    "border-secondary px-3 text-secondary-foreground after:left-0 hover:text-primary-foreground after:hover:bg-secondary sm:px-10"
                  }>
                  Process of Our Work <RightArrow width={"35"} height={"22"} />
                </ButtonOutline>
              </Link>
            </div>
            <VideoPlay img={video_thumb} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoPortfolio;
