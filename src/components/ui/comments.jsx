import Image from "next/image";
import Link from "next/link";

import team_1 from "@/assets/images/team-1.jpg";
import team_2 from "@/assets/images/team-2.jpg";
import { staticBluarDataUrl } from "@/lib/staticBluarDataUrl";

const Comments = () => {
  return (
    <div className="grid pb-20 lg:grid-cols-[auto_32%] lg:gap-16 2xl:grid-cols-[auto_25%] 2xl:gap-[143px]">
      <div>
        <h2 className="pb-7.5 font-bold text-primary-foreground [font-size:_clamp(33px,5vw,48px)]">
          Comments (32)
        </h2>
        <div className="flex gap-4 2sm:gap-7.5">
          <Link href={""}>
            <Image
              src={team_1}
              loading="lazy"
              placeholder="blur"
              blurDataURL={staticBluarDataUrl}
              alt="Philip Reyes"
              className="max-h-20 max-w-20 object-cover"
            />
          </Link>
          <div>
            <Link href={""} className="text-2xl font-bold leading-[80%]">
              Philip Reyes
            </Link>
            <p>
              Small apartments can be a canvas for creativity and innovation. By following these
              tips and making thoughtful design choices, you can transform your compact living space
              into a int functional, inviting
            </p>
            <span className="font-bold">Reply</span>
          </div>
        </div>
        <div className="ml-10 flex gap-4 pt-10 2sm:ml-28 2sm:gap-7.5">
          <Link href={""}>
            <Image
              src={team_2}
              loading="lazy"
              placeholder="blur"
              blurDataURL={staticBluarDataUrl}
              alt="Philip Reyes"
              className="max-h-20 max-w-20 object-cover"
            />
          </Link>
          <div>
            <Link href={""} className="text-2xl font-bold leading-[80%]">
              Mark Anderson
            </Link>
            <p>
              Small apartments can be a canvas for creativity and innovation. By following these
              tips and making thoughtful design choices, you can transform your compact living space
              into a int functional, inviting
            </p>
            <span className="font-bold">Reply</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Comments;
