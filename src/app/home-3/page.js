import AboutOne from "@/components/section/about/aboutOne";
import Feedback from "@/components/section/feedback";
import Gallery from "@/components/section/gallery";
import BannerThree from "@/components/section/heroes/bannerThree";
import ProjectsSlider from "@/components/section/projectsSlider";
import ServicesSlider from "@/components/section/servicesSlider";
import ShopSlider from "@/components/section/shopSlider";
import Testimonial from "@/components/section/testimonial";
import VideoPortfolio from "@/components/section/videoPortfolio";
import Counter from "@/components/ui/counter";
import TeamOne from "@/components/section/team/teamOne";
import Blog from "@/components/section/blog/blog";
import { productData } from "@/lib/fackData/productData";
import { bannerThreeData } from "@/lib/fackData/bannerThreeData";
import { aboutOneData } from "@/lib/fackData/aboutData";
import { counterData } from "@/lib/fackData/counterData";
import { galleryData } from "@/lib/fackData/galleryData";
import { servicesData } from "@/lib/fackData/servicesData";
import { teamData } from "@/lib/fackData/teamData";
import { projectsData } from "@/lib/fackData/projectsData";
import { testimonialData } from "@/lib/fackData/testimonialData";
import { feedbackData } from "@/lib/fackData/contactData";
import { blogData } from "@/lib/fackData/blogData";

export const metadata = {
  title: "Architronix -- Home-3",
  description: "Architronix is a next js and tailwind css website",
};
const Home3 = () => {
  return (
    <>
      <BannerThree data={bannerThreeData} />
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

export default Home3;
