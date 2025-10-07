import Feedback from "@/components/section/feedback";
import BlogCard from "@/components/ui/cards/blogCard";
import Pagination from "@/components/ui/pagination";
import SectionTitle from "@/components/ui/sectionTitle";
import SideBar from "@/components/ui/sideBar";
import { blogData } from "@/lib/fackData/blogData";

export const metadata = {
  title: "Architronix -- Blog Right Sidebar",
  description: "Architronix is a next js and tailwind css website",
};
const BlogRightSidebar = () => {
  return (
    <>
      <section>
        <div className="container-fluid">
          <SectionTitle
            sectionName={"Blog"}
            sectionTitle={"Design Insights & Inspiration"}
            sectionDesc={"Unveil the Secrets to Transforming Spaces"}
          />
        </div>
        <div className="container py-14 2sm:py-20 lg:py-30">
          <div className="grid items-start gap-x-[62px] lg:grid-cols-[auto_300px] 2xl:grid-cols-[auto_385px]">
            <div className="grid gap-x-5 gap-y-[75px] 2sm:grid-cols-2">
              {blogData.map(({ id, author, date, desc, tag, thumb, title }) => (
                <BlogCard key={id} date={date} tag={tag} thumb={thumb} title={title} />
              ))}
            </div>
            <SideBar />
          </div>
        </div>
        <Pagination />
      </section>
      <Feedback />
    </>
  );
};

export default BlogRightSidebar;
