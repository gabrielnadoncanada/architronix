"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "@/assets/icons/logo";
import MenuIcon from "@/assets/icons/menuIcon";
import { IoMdClose } from "react-icons/io";
import { menuList } from "@/lib/fackData/menuList";
import Search from "@/assets/icons/search";
import ShopCart from "@/assets/icons/shopCart";
import { cn, countCartProductQuantity } from "@/lib/utils";
import Offcanvas from "./offCanvas";
import Cart from "./cart";
import { useSelector } from "react-redux";
import useOverflowHidden from "@/hooks/useOverflowHidden";

const MobileNavbar = () => {
  const { products } = useSelector((state) => state.addToCart);
  const [isMenuActive, setIsMenuActive] = useState(false);
  const [dropDownActive, setDropDownActive] = useState("");
  const [offcanvaseActive, setOffcanvaseActive] = useState(false);
  const [cartActive, setCartActive] = useState(false);

  useOverflowHidden(isMenuActive);

  const handleDropDown = (e, id, isDropdown, isMegaMenu) => {
    // e.preventDefault()

    if (isDropdown.length || isMegaMenu.length) {
      setDropDownActive(dropDownActive ? "" : id);
      // setIsMenuActive(true)
    } else {
      setIsMenuActive(false);
    }
  };

  return (
    <div className="mobile-navbar">
      <div className="relative overflow-x-clip bg-[#f9f9f9] px-2.5">
        <div className="container-fluid">
          <div className="flex items-center justify-between py-4">
            <Link href={"/"} className="text-primary-foreground">
              <Logo height={"31"} width={"219"} />
            </Link>
            <div>
              <nav
                className={`absolute max-h-screen min-h-screen overflow-y-auto bg-[#F9FFFC] transition-all duration-500 ${isMenuActive ? "right-0" : "-right-[150%] sm:-right-full"} top-0 z-50 px-4 py-4`}>
                <div className="flex items-center justify-between">
                  <Link href={"/"} className="text-primary-foreground">
                    <Logo height={"31"} width={"219"} />
                  </Link>
                  <div onClick={() => setIsMenuActive(false)}>
                    <IoMdClose className="cursor-pointer text-2xl" />
                  </div>
                </div>
                <ul className="mt-7">
                  {menuList.map(({ id, isDropdown, name, path, isMegaMenu }, parentItem) => {
                    return (
                      <li key={id} onClick={(e) => handleDropDown(e, id, isDropdown, isMegaMenu)}>
                        <Link
                          href={path}
                          data-id={id}
                          className={`nav-link flex items-center gap-2 px-4 py-4 text-xl font-medium text-primary-foreground transition-all duration-500 ${dropDownActive === id ? "bg-primary text-secondary-foreground" : ""}`}>
                          {name}
                          {(isDropdown || isMegaMenu) && (
                            <span
                              className={`rotate-180 transition-all duration-500 ${dropDownActive === id ? "rotate-0 text-secondary-foreground" : ""}`}>
                              <svg
                                width="12"
                                height="9"
                                viewBox="0 0 12 9"
                                fill="currentColor"
                                xmlns="http://www.w3.org/2000/svg">
                                <path d="M11 8L6 2L1 8" />
                              </svg>
                            </span>
                          )}
                        </Link>
                        {isDropdown && (
                          <ul
                            className={`max-h-0 overflow-hidden px-4 pb-2 transition-all duration-500 ${dropDownActive === id ? "max-h-[500px] bg-primary text-secondary-foreground" : ""}`}>
                            {isDropdown.map(({ id, name, path }) => {
                              return (
                                <li key={id} className="leading-10">
                                  <Link
                                    data-id={parentItem.id}
                                    onClick={() => setIsMenuActive(false)}
                                    href={path}
                                    className='dropdown-item after:contents-[""] relative inline-block text-xl font-medium text-secondary-foreground after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-secondary after:transition-all after:duration-700 after:hover:w-full'>
                                    {name}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                        {isMegaMenu && (
                          <ul
                            className={`max-h-0 overflow-hidden px-4 pb-2 transition-all duration-500 ${dropDownActive === id ? "max-h-[700px] bg-primary text-secondary-foreground" : ""}`}>
                            {isMegaMenu.map(({ id, menus }) => {
                              return (
                                <ul key={id}>
                                  {menus.map(({ id, name, path, desc }) => {
                                    return (
                                      <li key={id} className="pb-5">
                                        <Link
                                          data-id={parentItem.id}
                                          onClick={() => setIsMenuActive(false)}
                                          href={path}
                                          className='dropdown-item after:contents-[""] relative inline-block text-xl font-medium text-secondary-foreground after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-secondary after:transition-all after:duration-700 after:hover:w-full'>
                                          {name}
                                        </Link>
                                        <span className="text-secondary-foreground_rgba block text-sm">
                                          {desc}
                                        </span>
                                      </li>
                                    );
                                  })}
                                </ul>
                              );
                            })}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                  <div className="flex items-center pt-5">
                    <li
                      className={cn(`cursor-pointer px-6 text-primary-foreground`)}
                      onClick={() => {
                        (setOffcanvaseActive(true), setIsMenuActive(false));
                      }}>
                      <Search height={"24"} width={"24"} />
                    </li>
                    <li
                      className={cn(
                        `relative flex cursor-pointer items-center pl-6 text-primary-foreground`,
                      )}
                      onClick={() => {
                        (setCartActive(true), setIsMenuActive(false));
                      }}>
                      <ShopCart height={"24"} width={"24"} />
                      {products.length ? (
                        <span className="absolute -right-4 -top-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-sm font-medium text-secondary-foreground">
                          {countCartProductQuantity(products)}
                        </span>
                      ) : (
                        ""
                      )}
                    </li>
                  </div>
                </ul>
              </nav>
              <div className="text-primary-foreground" onClick={() => setIsMenuActive(true)}>
                <MenuIcon className="cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
        <Offcanvas setOffcanvaseActive={setOffcanvaseActive} offcanvaseActive={offcanvaseActive} />
        <Cart setCartActive={setCartActive} cartActive={cartActive} />
      </div>
    </div>
  );
};

export default MobileNavbar;
