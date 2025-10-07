import RightArrow from "@/assets/icons/rightArrow";
import ButtonOutline from "@/components/ui/buttons/buttonOutline";
import AddressCard from "@/components/ui/cards/addressCard";
import InputFiled from "@/components/ui/inputFiled";
import SectionTitle from "@/components/ui/sectionTitle";
import TextAreaFiled from "@/components/ui/textAreaFiled";
import { addressList } from "@/lib/fackData/addressList";
import dynamic from "next/dynamic";

const LeafletMap = dynamic(() => import("@/components/ui/leafletMap"), {
  loading: () => <p>A map is loading</p>,
  ssr: false,
});

export const metadata = {
  title: "Architronix -- Contact-2",
  description: "Architronix is a next js and tailwind css website",
};
const ContactTwo = () => {
  return (
    <section className="mb-30">
      <div className="container-fluid">
        <SectionTitle
          sectionName={"Contact"}
          sectionTitle={"Let's Design Together"}
          sectionDesc={"Reach out to bring your dream spaces to life."}
        />
      </div>
      <div className="container pt-14 2sm:pt-20 lg:pt-30">
        <div>
          <div className="grid grid-cols-1 gap-y-6 2sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-0">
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
          <div className="relative z-[1] max-h-[517px] w-full pt-[84px]">
            <LeafletMap />
          </div>
        </div>
        {/* ------- contact form */}
        <div className="grid gap-x-30 gap-y-16 pt-14 2sm:pt-20 lg:grid-cols-2 lg:gap-y-0 lg:pt-30">
          <h2 className="font-extrabold leading-120 [font-size:_clamp(40px,7vw,90px)]">
            Have a Project in your mind?
          </h2>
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
  );
};

export default ContactTwo;
