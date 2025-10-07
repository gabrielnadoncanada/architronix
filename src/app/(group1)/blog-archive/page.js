import Feedback from "@/components/section/feedback";
import BlogCard from "@/components/ui/cards/blogCard";
import Pagination from "@/components/ui/pagination";
import SectionTitle from "@/components/ui/sectionTitle";
import { blogData } from "@/lib/fackData/blogData";

export const metadata = {
  title: "Architronix -- Blog Archive",
  description: "Architronix is a next js and tailwind css website",
};
const BlogArchive = () => {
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
          <div className="grid gap-x-5 gap-y-[75px] 2sm:grid-cols-2 lg:grid-cols-3">
            {blogData.map(({ id, date, tag, thumb, title }) => (
              <div key={id}>
                {" "}
                <BlogCard date={date} tag={tag} thumb={thumb} title={title} />{" "}
              </div>
            ))}
          </div>
        </div>
        <Pagination />
      </section>
      <Feedback />
    </>
  );
};

export default BlogArchive;
