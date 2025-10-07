"use client";
import React, { useState } from "react";
import TopNavbar from "./topNavbar";
import MobileNavbar from "./mobileNavbar";
import Logo from "@/assets/icons/logo";
import Link from "next/link";
import { menuListTwo } from "@/lib/fackData/menuListTwo";
import DropDownMenu from "./dropDownMenu";
import MegaMenuTwo from "./megaMenuTwo";
import Search from "@/assets/icons/search";
import ShopCart from "@/assets/icons/shopCart";
import Offcanvas from "./offCanvas";
import Cart from "./cart";
import { countCartProductQuantity } from "@/lib/utils";
import { useSelector } from "react-redux";
import { usePathname } from "next/navigation";
import useActiveNavLink from "@/hooks/useActiveNavLink";
import useStickyHeader from "@/hooks/useStickyHeader";

const HeaderFour = () => {
  const { products } = useSelector((state) => state.addToCart);
  const [offcanvaseActive, setOffcanvaseActive] = useState(false);
  const [cartActive, setCartActive] = useState(false);

  useStickyHeader();
  const pathName = usePathname();
  const home = "/home-4";
  useActiveNavLink(pathName, home);

  return (
    <header className="absolute left-0 top-0 z-50 w-full overflow-x-clip bg-gray">
      <div className="hidden xl:block">
        <TopNavbar />
      </div>
      <div className="container-fluid hidden border-b border-t border-border xl:block">
        <div className="bottom-navbar">
          <div className="relative flex items-center justify-between">
            <div>
              <Link href="/" className="text-primary-foreground">
                <Logo height={"31"} width={"219"} />
              </Link>
            </div>
            <nav>
              <ul className="flex items-center">
                {menuListTwo.map(({ id, isDropdown, name, path, isMegaMenu }) => {
                  return (
                    <li key={id} className="group">
                      <Link
                        href={path}
                        data-id={id}
                        className={`nav-link flex items-center gap-2 px-7 py-[34px] text-xl font-medium group-hover:bg-muted group-hover:text-secondary-foreground`}>
                        {name}
                        {(isDropdown || isMegaMenu) && (
                          <span
                            className={`rotate-180 transition-all duration-500 group-hover:rotate-0 group-hover:text-secondary-foreground`}>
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
                      {isDropdown.length && (
                        <DropDownMenu
                          dropDownList={isDropdown}
                          parentId={id}
                          bgColor={"bg-muted"}
                        />
                      )}
                      {isMegaMenu.length && <MegaMenuTwo dropDownList={isMegaMenu} parentId={id} />}
                    </li>
                  );
                })}
                <li
                  className="other_icon cursor-pointer px-6 text-primary-foreground"
                  onClick={() => setOffcanvaseActive(true)}>
                  <Search height={"24"} width={"24"} />
                </li>
                <li
                  className="other_icon relative flex cursor-pointer items-center pl-6 text-primary-foreground"
                  onClick={() => setCartActive(true)}>
                  <ShopCart height={"24"} width={"24"} />
                  {products.length ? (
                    <span className="absolute -right-4 -top-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-sm font-medium text-secondary-foreground">
                      {countCartProductQuantity(products)}
                    </span>
                  ) : (
                    ""
                  )}
                </li>
              </ul>
            </nav>
          </div>
          <Offcanvas
            setOffcanvaseActive={setOffcanvaseActive}
            offcanvaseActive={offcanvaseActive}
            bg_muted={"bg-muted"}
          />
          <Cart setCartActive={setCartActive} cartActive={cartActive} />
        </div>
      </div>
      <div className="block xl:hidden">
        <MobileNavbar bg_muted={"bg-muted"} />
      </div>
    </header>
  );
};

export default HeaderFour;
