import AboutOne from "@/components/section/about/aboutOne";
import Feedback from "@/components/section/feedback";
import Gallery from "@/components/section/gallery";
import BannerTwo from "@/components/section/heroes/bannerTwo";
import ProjectsSlider from "@/components/section/projectsSlider";
import Blog from "@/components/section/blog/blog";
import ShopSlider from "@/components/section/shopSlider";
import ServicesSlider from "@/components/section/servicesSlider";
import Testimonial from "@/components/section/testimonial";
import Counter from "@/components/ui/counter";
import VideoPortfolio from "@/components/section/videoPortfolio";
import { productData } from "@/lib/fackData/productData";
import TeamOne from "@/components/section/team/teamOne";
import { bannerTwoData } from "@/lib/fackData/bannerTwoData";
import { blogData } from "@/lib/fackData/blogData";
import { aboutOneData } from "@/lib/fackData/aboutData";
import { counterData } from "@/lib/fackData/counterData";
import { galleryData } from "@/lib/fackData/galleryData";
import { servicesData } from "@/lib/fackData/servicesData";
import { teamData } from "@/lib/fackData/teamData";
import { projectsData } from "@/lib/fackData/projectsData";

import { testimonialData } from "@/lib/fackData/testimonialData";
import { feedbackData } from "@/lib/fackData/contactData";

export const metadata = {
  title: "Architronix -- Home-2",
  description: "Architronix is a next js and tailwind css website",
};
const Home2 = () => {
  return (
    <>
      <BannerTwo data={bannerTwoData} />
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

export default Home2;
