import React from "react";
import SectionTitle from "../../ui/sectionTitle";
import TeamCardTwo from "../../ui/cards/teamCardTwo";
import TeamCardThree from "../../ui/cards/teamCardThree";

const TeamTwo = ({ data }) => {
  return (
    <section>
      <div className="container-fluid">
        <SectionTitle
          sectionName={"Credits"}
          sectionTitle={"Exploring Our Creations"}
          sectionDesc={"The Talented Team Behind 'Elegant Urban Oasis"}
        />
      </div>
      <div className="container pt-14 2sm:pt-20 lg:pt-30">
        <div className="grid gap-10 2sm:grid-cols-2">
          {data.slice(0, 4).map(({ id, desc, img, name, position, link }) => (
            <TeamCardTwo
              key={id}
              desc={desc}
              img={img}
              name={name}
              position={position}
              link={link}
            />
          ))}
        </div>
      </div>
      {/* ----  Other Credits */}
      <div className="container pt-30">
        <div className="relative ml-7 after:absolute after:-left-7 after:top-1/2 after:h-[130%] after:w-[1px] after:-translate-y-1/2 after:bg-primary xl:ml-12.5 after:xl:-left-12.5">
          <h1 className="text-5xl font-extrabold leading-110 text-primary-foreground 2sm:text-7xl lg:text-8xl xl:text-[130px]">
            Other <br /> Credits
          </h1>
        </div>
        <div className="mt-20 grid grid-cols-2 gap-[23px] lg:grid-cols-3">
          {data.slice(4, 6).map(({ id, desc, img, name, position, link }) => (
            <TeamCardThree
              key={id}
              desc={desc}
              img={img}
              name={name}
              position={position}
              link={link}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamTwo;
