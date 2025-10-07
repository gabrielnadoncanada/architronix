"use client";
import React from "react";
import BottomNavbar from "./bottomNavbar";
import MobileNavbar from "./mobileNavbar";

const HeaderThree = () => {
  return (
    <header className="absolute left-0 top-0 z-50 w-full overflow-x-clip">
      <div className="container-fluid">
        <div className="container border-b border-white">
          <div className="hidden xl:block">
            <BottomNavbar linkColor="text-white" />
          </div>
        </div>
      </div>
      <div className="block xl:hidden">
        <MobileNavbar />
      </div>
    </header>
  );
};

export default HeaderThree;
