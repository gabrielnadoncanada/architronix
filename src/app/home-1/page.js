import React from "react";
import AboutOne from "@/components/section/about/aboutOne";
import Gallery from "@/components/section/gallery";
import BannerOne from "@/components/section/heroes/bannerOne";
import ServicesSlider from "@/components/section/servicesSlider";
import VideoPortfolio from "@/components/section/videoPortfolio";
import ProjectsSlider from "@/components/section/projectsSlider";
import Testimonial from "@/components/section/testimonial";
import ShopSlider from "@/components/section/shopSlider";
import Feedback from "@/components/section/feedback";
import Counter from "@/components/ui/counter";
import TeamOne from "@/components/section/team/teamOne";
import Blog from "@/components/section/blog/blog";

import { productData } from "@/lib/fackData/productData";
import { bannerOneData } from "@/lib/fackData/bannerOneData";
import { testimonialData } from "@/lib/fackData/testimonialData";
import { aboutOneData } from "@/lib/fackData/aboutData";
import { counterData } from "@/lib/fackData/counterData";
import { feedbackData } from "@/lib/fackData/contactData";
import { galleryData } from "@/lib/fackData/galleryData";
import { servicesData } from "@/lib/fackData/servicesData";
import { teamData } from "@/lib/fackData/teamData";
import { projectsData } from "@/lib/fackData/projectsData";
import { blogData } from "@/lib/fackData/blogData";

export const metadata = {
  title: "Architronix -- Home-1",
  description: "Architronix is a next js and tailwind css website",
};

const Home1 = () => {
  return (
    <>
      <BannerOne data={bannerOneData} />
      <AboutOne data={aboutOneData} />
      <Counter data={counterData} />
      <Gallery data={galleryData} />
      <ServicesSlider data={servicesData} />
      <TeamOne data={teamData} />
      <VideoPortfolio />
      <ProjectsSlider data={projectsData} />
      <Testimonial data={testimonialData} />
      <ShopSlider data={productData.slice(0, 5)} />
      <Blog data={blogData} />
      <Feedback data={feedbackData} />
    </>
  );
};

export default Home1;
