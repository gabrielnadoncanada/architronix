import Link from "next/link";
import landing from "@/assets/images/hero-landing.jpg";
import RightArrow from "@/assets/icons/rightArrow";
import ButtonFill from "../ui/buttons/buttonFill";
import ButtonOutline from "../ui/buttons/buttonOutline";

const Banner = () => {
  return (
    <section
      className={`relative bg-cover bg-center bg-no-repeat pt-[100px]`}
      style={{ backgroundImage: `url(${landing.src})` }}>
      <div className="container-fluid">
        <div className="pb-[230px] pt-[160px]">
          <h1 className="text-center text-[60px] font-extrabold leading-[100%] text-primary-foreground md:text-[90px] lg:text-[120px] xl:text-[150px] 2xl:text-[200px]">
            Architecture Interior
          </h1>
          <div className="mt-14 flex flex-col items-center justify-center gap-5 md:flex-row">
            <Link href={"https://1.envato.market/zNED0G"}>
              <ButtonFill className={"gap-3 after:left-0"}>
                Buy Architronix <RightArrow width={"35"} height={"22"} />{" "}
              </ButtonFill>
            </Link>
            <Link href={"#demos"}>
              <ButtonOutline className={"after:z-[1]"}>
                {" "}
                <span className="z-10">View Demos</span>{" "}
              </ButtonOutline>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
