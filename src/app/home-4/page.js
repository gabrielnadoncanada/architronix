import AboutOne from "@/components/section/about/aboutOne";
import Blog from "@/components/section/blog/blog";
import Feedback from "@/components/section/feedback";
import Gallery from "@/components/section/gallery";
import BannerOne from "@/components/section/heroes/bannerOne";
import ProjectsSlider from "@/components/section/projectsSlider";
import ServicesSlider from "@/components/section/servicesSlider";
import Testimonial from "@/components/section/testimonial";
import Counter from "@/components/ui/counter";
import VideoPortfolio from "@/components/section/videoPortfolio";
import TeamOne from "@/components/section/team/teamOne";
import ShopSlider from "@/components/section/shopSlider";
import { productData } from "@/lib/fackData/productData";
import { bannerFourData } from "@/lib/fackData/bannerFourData";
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
  title: "Architronix -- Home-4",
  description: "Architronix is a next js and tailwind css website",
};
const Home4 = () => {
  return (
    <>
      <BannerOne
        data={bannerFourData}
        text_muted={"text-muted"}
        bg_muted={"bg-muted"}
        border_muted={"border-muted"}
      />
      <AboutOne data={aboutOneData} text_muted={"text-muted"} bg_muted={"bg-muted"} />
      <Counter data={counterData} text_muted={"text-muted"} bg_muted={"bg-muted"} />
      <Gallery data={galleryData} text_muted={"text-muted"} bg_muted={"bg-muted"} />
      <ServicesSlider data={servicesData} text_muted={"text-muted"} bg_muted={"bg-muted"} />
      <TeamOne data={teamData} text_muted={"text-muted"} bg_muted={"bg-muted"} />
      <VideoPortfolio
        text_muted={"text-muted"}
        bg_muted={"bg-muted"}
        after_bg_muted={"after:bg-muted"}
      />
      <ProjectsSlider data={projectsData} text_muted={"text-muted"} bg_muted={"bg-muted"} />
      <Testimonial data={testimonialData} text_muted={"text-muted"} bg_muted={"bg-muted"} />
      <ShopSlider data={productData.slice(0, 5)} text_muted={"text-muted"} bg_muted={"bg-muted"} />
      <Blog data={blogData} text_muted={"text-muted"} bg_muted={"bg-muted"} />
      <Feedback data={feedbackData} />
    </>
  );
};

export default Home4;
