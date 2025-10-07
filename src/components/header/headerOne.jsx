"use client";
import React, { useEffect } from "react";
import TopNavbar from "./topNavbar";
import BottomNavbar from "./bottomNavbar";
import MobileNavbar from "./mobileNavbar";

const HeaderOne = () => {
  return (
    <>
      <header className="header-one absolute left-0 top-0 z-40 w-full overflow-x-clip bg-gray">
        <div className="hidden xl:block">
          <TopNavbar />
        </div>

        <div className="hidden border-b border-t border-border xl:block">
          <div className="container-fluid">
            <BottomNavbar />
          </div>
        </div>

        <div className="block xl:hidden">
          <MobileNavbar />
        </div>
      </header>
    </>
  );
};

export default HeaderOne;
