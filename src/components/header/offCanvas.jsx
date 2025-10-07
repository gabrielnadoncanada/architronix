"use client";
import React from "react";
import CloseIcon from "@/assets/icons/closeIcon";
import Search from "@/assets/icons/search";
import useOverflowHidden from "@/hooks/useOverflowHidden";
import { cn } from "@/lib/utils";

const Offcanvas = ({ setOffcanvaseActive, offcanvaseActive, bg_muted }) => {
  // useOverflowHidden(offcanvaseActive)
  return (
    <div
      className={cn(
        `h-full min-h-screen w-full bg-primary ${bg_muted} fixed z-40 ${offcanvaseActive ? "visible top-0" : "invisible -top-[400%]"} left-0 transition-all duration-700`,
      )}>
      <div className="relative w-full">
        <button
          onClick={() => setOffcanvaseActive(false)}
          className="absolute right-10 top-10 text-secondary-foreground">
          <CloseIcon />
        </button>
      </div>
      <hr />
      <form className="container mx-auto flex h-full flex-col justify-center">
        <h1 className="mb-5 font-extrabold leading-[100%] text-secondary-foreground [font-size:_clamp(90px,14vw,200px)]">
          Search
        </h1>
        <div className="relative">
          <input
            type="text"
            placeholder="Type & Hit Enter"
            required
            className="placeholder:text-secondary-foreground_rgba w-full border-[1.5px] border-secondary bg-transparent px-9 py-[19px] text-2xl font-medium text-secondary_rgba outline-none 2sm:text-[35px]"
          />
          <span className="absolute right-7 top-1/2 -translate-y-1/2 cursor-pointer text-secondary-foreground">
            {" "}
            <Search height={"38"} width={"38"} />
          </span>
        </div>
      </form>
    </div>
  );
};

export default Offcanvas;
