import AboutTwo from "@/components/section/about/aboutTwo";
import Expertise from "@/components/section/expertise";
import Feedback from "@/components/section/feedback";
import TeamCardOne from "@/components/ui/cards/teamCardOne";
import SectionTitle from "@/components/ui/sectionTitle";
import { teamData } from "@/lib/fackData/teamData";
import { cardSlideAnimation } from "@/lib/utils";
import { aboutTwoData } from "@/lib/fackData/aboutData";

import { expertiseData } from "@/lib/fackData/expertiseData";

export const metadata = {
  title: "Architronix -- About Us",
  description: "Architronix is a next js and tailwind css website",
};
const AboutUs = () => {
  return (
    <>
      <AboutTwo data={aboutTwoData} />
      <Expertise data={expertiseData} />

      <section className="pt-20">
        <div className="container-fluid">
          <SectionTitle
            sectionName={"Team"}
            sectionTitle={"Architects of Architronix"}
            sectionDesc={"Where Imagination Takes Flight, and Excellence Blossoms"}
            button_text={"All Architects"}
            link={"/team"}
          />
        </div>
        <div className="container pt-14 2sm:pt-20 lg:pt-[340px]">
          <div className="grid gap-7 2sm:grid-cols-2 lg:grid-cols-3">
            {teamData.map(({ id, img, name, position, social_link }) => (
              <TeamCardOne
                key={id}
                img={img}
                name={name}
                position={position}
                social_link={social_link}
                prantCalss={"team-card"}
                cardVariants={cardSlideAnimation()}
              />
            ))}
          </div>
        </div>
      </section>

      <Feedback />
    </>
  );
};

export default AboutUs;
