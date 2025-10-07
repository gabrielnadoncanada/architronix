import dynamic from "next/dynamic";
import Image from "next/image";

import AddressCard from "@/components/ui/cards/addressCard";
import SectionTitle from "@/components/ui/sectionTitle";
import { addressList } from "@/lib/fackData/addressList";
import InputFiled from "@/components/ui/inputFiled";
import TextAreaFiled from "@/components/ui/textAreaFiled";
import RightArrow from "@/assets/icons/rightArrow";
import from_img from "@/assets/images/contact-image.jpg";
import Feedback from "@/components/section/feedback";
import ButtonOutline from "@/components/ui/buttons/buttonOutline";

const LeafletMap = dynamic(() => import("@/components/ui/leafletMap"), {
  loading: () => <p>A map is loading</p>,
  ssr: false,
});

export const metadata = {
  title: "Architronix -- Contact",
  description: "Architronix is a next js and tailwind css website",
};

const Contact = () => {
  return (
    <>
      {/* ------ address and map start */}
      <section>
        <div className="container-fluid">
          <SectionTitle
            sectionName={"Contact"}
            sectionTitle={"Let's Design Together"}
            sectionDesc={"Reach out to bring your dream spaces to life."}
          />
        </div>
        <div className="container pt-14 2sm:pt-20 lg:pt-30">
          <div className="grid lg:grid-cols-[32%_auto]">
            <div className="grid grid-cols-1 gap-y-6 2sm:grid-cols-2 lg:grid-cols-1">
              {addressList.map(({ id, address, company, country, email, phone, lat_lng }) => (
                <AddressCard
                  key={id}
                  id={id}
                  address={address}
                  company={company}
                  country={country}
                  email={email}
                  phone={phone}
                  lat_lng={lat_lng}
                />
              ))}
            </div>
            <div className="z-[1] mt-16 max-h-[392px] w-full lg:sticky lg:top-20 lg:mt-0">
              <LeafletMap />
            </div>
          </div>
        </div>
      </section>
      {/* ------ address and map end */}

      {/* ------ contact form start */}
      <section>
        <div className="container-fluid">
          <SectionTitle
            sectionName={"Inquiry"}
            sectionTitle={"Have a Project in your mind?"}
            sectionDesc={"Write us directly"}
          />
        </div>
        <div className="container pt-14 2sm:pt-20 lg:pt-30">
          <div className="grid gap-5 lg:grid-cols-2">
            <Image
              src={from_img}
              loading="lazy"
              placeholder="blur"
              alt="contact-form"
              className="h-auto w-full"
            />
            <form>
              <InputFiled placeholderc={"Your Name"} type={"text"} className={"mb-[13px]"} />
              <div className="flex flex-col gap-x-5 sm:flex-row">
                <InputFiled placeholderc={"Phone Number"} type={"number"} className={"mb-[13px]"} />
                <InputFiled placeholderc={"Your Email"} type={"email"} className={"mb-[13px]"} />
              </div>
              <TextAreaFiled
                placeholder={"Type your massage"}
                className={"mb-[13px] min-h-[223px]"}
              />
              <div className="flex justify-end">
                <ButtonOutline>
                  Send massage <RightArrow height={"22"} width={"35"} />
                </ButtonOutline>
              </div>
            </form>
          </div>
        </div>
      </section>
      {/* ------ contact form end */}
      <Feedback />
    </>
  );
};

export default Contact;
