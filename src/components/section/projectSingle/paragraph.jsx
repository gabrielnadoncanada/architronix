import React from "react";

const Paragraph = () => {
  return (
    <div className="container py-16 sm:py-30">
      <div className="relative ml-5 max-w-[895px] after:absolute after:-left-5 after:top-1/2 after:h-[115%] after:w-[1px] after:-translate-y-1/2 after:bg-primary sm:ml-12.5 sm:after:-left-12.5 sm:after:h-[130%]">
        <p className="text-primary-foreground lg:pr-4">
          The structural system is composed of pillars and beams with the same section, connected by
          a metallic cube that works as a structural node. When combined, they can result in
          different configurations of layouts and attend several programs within a limit of up to
          three floors, either in a flat or sloped terrain. the external and internal finishings,
          such as floors, walls and linings, are also conceived as part of a docking system. In this
          way, you can assembly and disassemble the residence in the lot without generating waste or
          consuming natural resources such as water – abundantly wasted in conventional
          construction. From design to conclusion can take only 6 months.
        </p>
      </div>
    </div>
  );
};

export default Paragraph;
