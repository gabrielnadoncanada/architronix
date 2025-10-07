import Link from "next/link";
import React from "react";
import SocialMediaList from "../ui/socialMediaList";
import { topNavbarData } from "@/lib/fackData/headerData";

const TopNavbar = () => {
  return (
    <div className="container-fluid flex items-center justify-between py-4">
      <p className="mb-0 font-semibold">{topNavbarData.welcomeMessage}</p>

      <div className="flex items-center gap-[20px] divide-x divide-black">
        <p className="font-bold">
          {" "}
          <span>{topNavbarData.phone.label}</span>{" "}
          <Link href={topNavbarData.phone.link}>{topNavbarData.phone.number}</Link>
        </p>
        <div className="pl-5">
          <SocialMediaList />
        </div>
      </div>
    </div>
  );
};

export default TopNavbar;
