import Link from "next/link";
import RightArrow from "@/assets/icons/rightArrow";
import InputFiled from "./inputFiled";
import ButtonOutline from "./buttons/buttonOutline";
import { blogData } from "@/lib/fackData/blogData";
import { categoriesData, tagsData, recentPostsData } from "@/lib/fackData/sidebarData";
import Image from "next/image";
const SideBar = ({ order }) => {
  return (
    <div className={`lg:sticky lg:top-16 lg:pb-16 ${order}`}>
      <div>
        <h1 className="mb-[30px] font-semibold leading-[100%] text-primary-foreground [font-size:_clamp(33px,5vw,48px)]">
          Serach
        </h1>
        <InputFiled placeholderc={"Type & Hit Enter"} type={"text"} />
      </div>
      {/* --------- category */}
      <div className="pt-17.5">
        <h1 className="mb-[30px] font-semibold leading-[100%] text-primary-foreground [font-size:_clamp(33px,5vw,48px)]">
          Categories
        </h1>
        <ul>
          {categoriesData.map(({ id, categories, post }) => {
            return (
              <li
                key={id}
                className="mb-[22px] flex items-center gap-[27px] text-primary-foreground last:mb-0">
                <RightArrow width={"35"} height={"22"} />
                <Link
                  href={""}
                  className="relative inline-block text-xl leading-160 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-primary after:transition-all after:duration-500 hover:after:w-full">
                  <span className="font-medium text-primary-foreground">{categories}</span>{" "}
                  <span className="font-bold text-primary-foreground">({post})</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      {/* -------- tag */}
      <div className="pt-17.5">
        <h1 className="mb-[30px] font-semibold leading-[100%] text-primary-foreground [font-size:_clamp(33px,5vw,48px)] last:mb-0">
          Tags
        </h1>
        <div className="flex flex-wrap gap-3">
          {tagsData.map(({ id, link, tag }) => (
            <Link href={link} key={id}>
              {" "}
              <ButtonOutline className={"border px-2.5 py-[5px] font-normal sm:py-[5px]"}>
                {" "}
                <span className="text-lg">{tag}</span>{" "}
              </ButtonOutline>{" "}
            </Link>
          ))}
        </div>
      </div>

      {/* -------- Recent post */}
      <div className="pt-17.5">
        <h1 className="mb-[30px] font-semibold leading-[100%] text-primary-foreground [font-size:_clamp(33px,5vw,48px)] last:mb-0">
          Recent Posts
        </h1>
        {blogData.slice(0, 3).map(({ id, date, title, thumb }) => {
          return (
            <div key={id} className="mb-7.5 flex gap-[26px] last:mb-0">
              <div className="max-w-[162px]">
                <Image src={thumb} loading="lazy" placeholder="blur" alt={title} />
              </div>
              <div>
                <Link
                  href={"/blog-single"}
                  className="hover-underline text-2xl font-semibold leading-120">
                  <span>{title.length > 25 ? title.slice(0, 25) + "..." : title}</span>
                </Link>
                <p className="text-primary">{date}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SideBar;
