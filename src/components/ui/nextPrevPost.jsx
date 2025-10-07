import Link from "next/link";
import RightArrow from "@/assets/icons/rightArrow";

const NextPrevPost = ({ link, title, arrowRotate }) => {
  return (
    <div className="flex flex-col justify-between gap-5 pt-8 lg:flex-row lg:items-center lg:pt-0">
      <div className="flex items-center gap-[26px]">
        <Link href={""} className="rotate-180 text-primary-foreground">
          <RightArrow width={"50"} height={"40px"} />
        </Link>
        <Link
          href={""}
          className="hover-underline max-w-[427px] text-2xl font-semibold leading-160">
          <span>Sustainable Living: Eco-Friendly Design Choices for Your Home</span>
        </Link>
      </div>
      <p className="hidden h-full min-h-[77px] w-0.5 bg-primary lg:block"></p>
      <div className="flex items-center gap-[26px] self-end">
        <Link
          href={""}
          className="hover-underline max-w-[427px] text-right text-2xl font-semibold leading-160">
          <span>Sustainable Living: Eco-Friendly Design Choices for Your Home</span>
        </Link>
        <Link href={""} className="text-primary-foreground">
          <RightArrow width={"50"} height={"40px"} />
        </Link>
      </div>
    </div>
  );
};

export default NextPrevPost;
