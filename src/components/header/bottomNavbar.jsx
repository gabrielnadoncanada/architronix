"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import DropDownMenu from "./dropDownMenu";
import MegaMenu from "./megaMenu";
import Logo from "@/assets/icons/logo";
import Search from "@/assets/icons/search";
import { menuList } from "@/lib/fackData/menuList";
import Offcanvas from "./offCanvas";
import Cart from "./cart";
import { cn, countCartProductQuantity } from "@/lib/utils";
import ShopCart from "@/assets/icons/shopCart";
import { useSelector } from "react-redux";
import { usePathname } from "next/navigation";
import useActiveNavLink from "@/hooks/useActiveNavLink";
import useStickyHeader from "@/hooks/useStickyHeader";

const BottomNavbar = ({ linkColor }) => {
  const { products } = useSelector((state) => state.addToCart);
  const [offcanvaseActive, setOffcanvaseActive] = useState(false);
  const [cartActive, setCartActive] = useState(false);

  useStickyHeader(linkColor);
  const pathName = usePathname();
  useActiveNavLink(pathName);

  return (
    <>
      <div className="bottom-navbar flex items-center justify-between">
        <div>
          <Link href="/" className={cn(`logo text-primary-foreground ${linkColor}`)}>
            <Logo height={"31"} width={"219"} />
          </Link>
        </div>
        <nav>
          <ul className="flex items-center">
            {menuList.map(({ id, isDropdown, name, path, isMegaMenu }) => {
              return (
                <li key={id} className="group">
                  <Link
                    href={path}
                    data-id={id}
                    className={cn(
                      `nav-link flex items-center gap-2 px-7 py-[34px] text-xl font-medium group-hover:bg-primary group-hover:text-secondary-foreground ${linkColor}`,
                    )}>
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
                  {isDropdown.length && <DropDownMenu dropDownList={isDropdown} parentId={id} />}
                  {isMegaMenu.length && <MegaMenu dropDownList={isMegaMenu} parentId={id} />}
                </li>
              );
            })}
            <li
              className={cn(`other_icon cursor-pointer px-6 text-primary-foreground ${linkColor}`)}
              onClick={() => setOffcanvaseActive(true)}>
              <Search height={"24"} width={"24"} />
            </li>
            <li
              className={cn(
                `other_icon relative flex cursor-pointer pl-6 text-primary-foreground ${linkColor}`,
              )}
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
      <Offcanvas setOffcanvaseActive={setOffcanvaseActive} offcanvaseActive={offcanvaseActive} />
      <Cart setCartActive={setCartActive} cartActive={cartActive} />
    </>
  );
};

export default BottomNavbar;
