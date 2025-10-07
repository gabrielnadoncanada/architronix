import React from "react";
import SectionTitle from "../../ui/sectionTitle";
import TeamCardOne from "../../ui/cards/teamCardOne";
import { cardSlideAnimation } from "@/lib/utils";

const TeamOne = ({ data, text_muted, bg_muted }) => {
  return (
    <section className="pt-20">
      <div className="container-fluid">
        <SectionTitle
          sectionName={"Team"}
          sectionTitle={"Architects of Architronix"}
          sectionDesc={"Where Imagination Takes Flight, and Excellence Blossoms"}
          button_text={"All Architects"}
          link={"/team"}
          text_muted={text_muted}
          bg_muted={bg_muted}
        />
      </div>
      <div className="container pt-14 2sm:pt-20 lg:pt-[340px]">
        <div className="grid gap-7 2sm:grid-cols-2 lg:grid-cols-3">
          {data.slice(0, 3).map(({ id, img, name, position, social_link }) => (
            <TeamCardOne
              key={id}
              img={img}
              name={name}
              position={position}
              social_link={social_link}
              prantCalss={"team-card"}
              text_muted={text_muted}
              cardVariants={cardSlideAnimation()}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamOne;
