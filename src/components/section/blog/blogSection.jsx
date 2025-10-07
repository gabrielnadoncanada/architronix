import React from "react";
import SectionTitle from "../../ui/sectionTitle";
import BlogSlider from "../blogSlider";
import { blogData } from "@/lib/fackData/blogData";

const Blog = ({ text_muted, bg_muted }) => {
  return (
    <section className="pt-20">
      <div className="container-fluid">
        <SectionTitle
          sectionName={"Blog"}
          sectionTitle={"Design Insights & Inspiration"}
          sectionDesc={"Unveil the Secrets to Transforming Spaces"}
          text_muted={text_muted}
          bg_muted={bg_muted}
        />
      </div>
      <div className="container pt-14 2sm:pt-20 lg:pt-30">
        <BlogSlider data={blogData.slice(0, 4)} text_muted={text_muted} />
      </div>
    </section>
  );
};

export default Blog;
