"use client";
import Link from "next/link";
import Logo from "@/assets/icons/logo";
import RightArrow from "@/assets/icons/rightArrow";
import ButtonFill from "../ui/buttons/buttonFill";
import useStickyHeader from "@/hooks/useStickyHeader";

const Header = () => {
  useStickyHeader();
  return (
    <header className="absolute left-0 top-0 z-40 w-full bg-background py-4 shadow-md">
      <div className="container-fluid">
        <div className="bottom-navbar">
          <div className="flex flex-col items-center justify-between sm:flex-row">
            <div className="flex items-center justify-between py-3">
              <Logo height={"31"} width={"219"} />
            </div>
            <Link
              href={"https://1.envato.market/zNED0G"}
              className="mt-5 hidden sm:mt-0 sm:inline-block">
              <ButtonFill className={"gap-3 after:left-0"}>
                Buy Architronix <RightArrow width={"35"} height={"22"} />{" "}
              </ButtonFill>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
