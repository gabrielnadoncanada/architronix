import Image from "next/image";
import Link from "next/link";
import SideBar from "@/components/ui/sideBar";
import blog_single_image from "@/assets/images/blog-single-image.jpg";
import blog_inner_img from "@/assets/images/blog-inner-image.jpg";
import QuoteIcon from "@/assets/icons/quoteIcon";
import { blogData } from "@/lib/fackData/blogData";
import Feedback from "@/components/section/feedback";
import BlogSlider from "@/components/section/blogSlider";
import NextPrevPost from "@/components/ui/nextPrevPost";
import ButtonOutline from "@/components/ui/buttons/buttonOutline";
import Comments from "@/components/ui/comments";
// import Leavecomment from '@/components/ui/leaveComment'
import SocialMediaList from "@/components/ui/socialMediaList";
import LeaveComment from "@/components/ui/leavecomment";
import { tagsData } from "@/lib/fackData/tagsData";

export const metadata = {
  title: "Architronix -- Blog Single",
  description: "Architronix is a next js and tailwind css website",
};

const BlogSingle = () => {

  return (
    <>
      <section className="">
        <div
          className='after:contents-[""] relative z-[1] bg-no-repeat object-cover pb-[68px] pt-[150px] after:absolute after:bottom-0 after:left-0 after:z-[-1] after:h-full after:w-full after:bg-bottom-liner lg:pt-[200px] xl:pt-[300px] 2xl:pt-[448px]'
          style={{ backgroundImage: `url(${blog_single_image.src})` }}>
          <div className="container">
            <h1 className="font-extrabold leading-110 text-[#F9FFFC] [font-size:_clamp(48px,6vw,90px)]">
              Maximizing Small Spaces: Tips for Cozy Apartment Living
            </h1>
            <p className="mt-14 flex gap-[1px] text-secondary-foreground sm:gap-[9px]">
              {" "}
              <span>15 November ‘23</span> / <span>Interior</span> / <span>5 min read</span>{" "}
            </p>
          </div>
        </div>
        <div className="container pt-14 2sm:pt-20 lg:pt-30">
          <div className="grid items-start lg:grid-cols-[auto_400px] lg:gap-16 2xl:grid-cols-[auto_427px] 2xl:gap-[130px]">
            <div>
              <div>
                <p className="text-primary-foreground">
                  In the fast-paced world of urban living, the allure of compact city apartments
                  iundeniable. The challenge lies in transforming these small spaces into
                  comfortable, stylish havens that cater to both function and aesthetics. With a
                  touch of creativity and a keen eye for design, you can create a cozy, inviting
                  apartment that maximizes every inch of space. Into this blog we'll explore some
                  key tips for making the most of your small apartment, turning it into a to warm
                  and functional home.
                </p>
                <h3 className="mb-[14px] pt-[23px] text-3xl font-bold leading-135 text-primary-foreground 2sm:text-4xl">
                  Embrace Minimalism:
                </h3>
                <p className="text-primary-foreground">
                  In a smaller living space, less is often more. Embrace minimalism by selecting
                  furniture with clean lines, uncluttered surfaces, and a neutral color palette. A
                  minimalist to approach not only creates a sleek and open environment but also
                  instills an sense of calm and tranquility in your apartment.
                </p>
              </div>

              <div>
                <h3 className="mb-[14px] pt-[23px] text-3xl font-bold leading-135 text-primary-foreground 2sm:text-4xl">
                  Multi-Functional Furniture:
                </h3>
                <Image
                  src={blog_inner_img}
                  loading="lazy"
                  placeholder="blur"
                  width={"auto"}
                  height={"auto"}
                  alt="Multi-Functional Furniture"
                  className="h-full w-full pb-12.5 pt-9"
                />
                <p className="text-primary-foreground">
                  In a smaller living space, less is often more. Embrace minimalism by selecting
                  furniture with clean lines, uncluttered surfaces, and a neutral color palette. A
                  minimalist to approach not only creates a sleek and open environment but also
                  instills an sense of calm and tranquility in your apartment.
                </p>
              </div>

              <div>
                <h3 className="mb-[14px] pt-[23px] text-3xl font-bold leading-135 text-primary-foreground 2sm:text-4xl">
                  Vertical Storage Solutions:
                </h3>
                <p className="text-primary-foreground">
                  In a smaller living space, less is often more. Embrace minimalism by selecting
                  furniture with clean lines, uncluttered surfaces, and a neutral color palette. A
                  minimalist to approach not only creates a sleek and open environment but also
                  instills an sense of calm and tranquility in your apartment.
                </p>
                <blockquote className="flex gap-6 pb-16 pt-20">
                  <span className="text-secondary-foreground">
                    <QuoteIcon width={"121"} />
                  </span>
                  <div>
                    Lighting plays a vital role in enhancing the atmosphere of your apartment.
                    Choose ambient and task lighting that complements your decor. Well an placed
                    fixtures not only visually expand your space but also contribute to a warm and
                    cozy ambiance.
                    <div className='after:contents-[""] relative left-5 mt-4 after:absolute after:-left-5 after:top-0 after:h-full after:w-[1px] after:bg-primary'>
                      <p className="font-extrabold text-primary-foreground">John Smith</p>
                      <span>Smith & Co. Architecture.</span>
                    </div>
                  </div>
                </blockquote>

                <p className="text-primary-foreground">
                  In a smaller living space, less is often more. Embrace minimalism by selecting
                  furniture with clean lines, uncluttered surfaces, and a neutral color palette. A
                  minimalist to approach not only creates a sleek and open environment but also
                  instills an sense of calm and tranquility in your apartment.
                </p>
                <p className="pt-[18px] text-primary-foreground">
                  In a smaller living space, less is often more. Embrace minimalism by selecting
                  furniture with clean lines, uncluttered surfaces, and a neutral color palette. A
                  minimalist to approach not only creates a sleek and open environment but also
                  instills an sense of calm and tranquility in your apartment.
                </p>
                <p className="pt-[18px] text-primary-foreground">
                  In a smaller living space, less is often more. Embrace minimalism by selecting
                  furniture with clean lines, uncluttered surfaces, and a neutral color palette. A
                  minimalist to approach not only creates a sleek and open environment but also
                  instills an sense of calm and tranquility in your apartment.
                </p>
              </div>

              <div>
                <h3 className="mb-[14px] pt-12.5 text-3xl font-bold leading-135 text-primary-foreground 2sm:text-4xl">
                  Use Light Colors:
                </h3>
                <p className="text-primary-foreground">
                  In a smaller living space, less is often more. Embrace minimalism by selecting
                  furniture with clean lines, uncluttered surfaces, and a neutral color palette. A
                  minimalist to approach not only creates a sleek and open environment but also
                  instills an sense of calm and tranquility in your apartment.
                </p>
              </div>

              <div>
                <h3 className="mb-[14px] pt-[54px] text-3xl font-bold leading-135 text-primary-foreground 2sm:text-4xl">
                  Smart Storage Solutions:
                </h3>
                <p className="text-primary-foreground">
                  In a smaller living space, less is often more. Embrace minimalism by selecting
                  furniture with clean lines, uncluttered surfaces, and a neutral color palette. A
                  minimalist to approach not only creates a sleek and open environment but also
                  instills an sense of calm and tranquility in your apartment.
                </p>
                <p className="pt-[18px] text-primary-foreground">
                  In a smaller living space, less is often more. Embrace minimalism by selecting
                  furniture with clean lines, uncluttered surfaces, and a neutral color palette. A
                  minimalist to approach not only creates a sleek and open environment but also
                  instills an sense of calm and tranquility in your apartment.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-[54px]">
                {tagsData.map(({ id, link, tag }) => {
                  return (
                    <Link href={""} key={id}>
                      <ButtonOutline className={"border px-2.5 py-[5px] font-normal sm:py-[5px]"}>
                        {" "}
                        <span className="text-lg">{tag}</span>{" "}
                      </ButtonOutline>
                    </Link>
                  );
                })}
              </div>
              <div className="flex items-center gap-7 pt-7.5">
                <strong>Share on:</strong>
                <SocialMediaList />
              </div>
              <hr className="mb-12.5 mt-[22px]" />
            </div>
            {/* ---------- sidebar */}
            <SideBar />
          </div>
          {/* ------ next and prev post */}
          <NextPrevPost />
          <hr className="mb-17.5 mt-12.5 w-full max-w-[830px]" />
          {/* ------- comments */}
          <Comments />
          <LeaveComment />
          {/* ---------- related post */}
          <div>
            <h2 className="pb-[32px] font-bold leading-120 text-primary-foreground [font-size:_clamp(33px,5vw,48px)]">
              Related Post
            </h2>
            <BlogSlider data={blogData.slice(0, 4)} />
          </div>
        </div>
      </section>
      <Feedback />
    </>
  );
};

export default BlogSingle;
