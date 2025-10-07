import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import SectionTitle from "../ui/sectionTitle";
import faq_img from "@/assets/images/faq-image.jpg";
import SectionSidebarImg from "../ui/sectionSidebarImg";
const Faq = ({ data, className }) => {
  return (
    <section className={`pt-20 ${className}`}>
      <div className="container-fluid">
        <SectionTitle
          sectionName={"FAQ"}
          sectionTitle={"Design Insights Unveiled"}
          sectionDesc={"Answers to Your Design Questions"}
        />
      </div>
      <div className="container pt-14 2sm:pt-20 lg:pt-30">
        <div className="grid items-center gap-17.5 lg:grid-cols-[40%_auto]">
          <div>
            <SectionSidebarImg img={faq_img} section_name={"faq-background"} />
          </div>

          <div>
            <Accordion type="single" defaultValue="1" collapsible>
              {data.map(({ id, ans, question }) => {
                return (
                  <AccordionItem value={id} className="mb-2.5">
                    <AccordionTrigger className="border border-primary px-6 text-xl font-semibold sm:px-12.5">
                      {question}
                    </AccordionTrigger>
                    <AccordionContent className="mt-[22px] px-6 sm:px-12.5">{ans}</AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
