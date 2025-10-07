"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import PlayIcon from "@/assets/icons/playIcon";
import ModalVideo from "react-modal-video";
import "/node_modules/react-modal-video/scss/modal-video.scss";
import useOverflowHidden from "@/hooks/useOverflowHidden";
import { cardSlideAnimation } from "@/lib/utils";

const VideoPlay = ({ img }) => {
  const [isOpen, setOpen] = useState(false);
  useOverflowHidden(isOpen);
  return (
    <>
      <motion.div
        initial="offscreen"
        whileInView="onscreen"
        variants={cardSlideAnimation()}
        viewport={{ once: true, amount: 0.2 }}
        className="relative mt-10 max-h-[400px] lg:mt-0">
        <Image
          src={img}
          loading="lazy"
          placeholder="blur"
          alt="video"
          width={"auto"}
          height={"auto"}
          className="mx-auto h-full w-full max-w-[698px]"
        />
        <ModalVideo
          channel="youtube"
          youtube={{ mute: 0, autoplay: 0 }}
          isOpen={isOpen}
          videoId="lfDZJqSrIuk"
          onClose={() => setOpen(false)}
        />

        <div
          onClick={() => setOpen(true)}
          className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#D9D9D9]/[.78] text-primary-foreground md:h-[109px] md:w-[109px]">
          <span className="ml-2.5">
            <PlayIcon width={"30"} height={"36"} />
          </span>
        </div>
      </motion.div>
    </>
  );
};

export default VideoPlay;
