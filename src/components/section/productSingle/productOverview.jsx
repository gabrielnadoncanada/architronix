"use client";
import React, { useContext, useState } from "react";
import Rating from "../../ui/rating";
import Plus from "@/assets/icons/plus";
import Minus from "@/assets/icons/minus";
import ButtonFill from "@/components/ui/buttons/buttonFill";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/addToCartSlice";
import Link from "next/link";

const ProductOverview = ({ findProduct }) => {
  const { id, product_name, price, rating, product_overview, product_img } = findProduct;
  const [productQuantity, setProductQuantity] = useState(1);
  const dispatch = useDispatch();

  const handleProdcutQuantity = (type) => {
    if (type === "increment") {
      setProductQuantity(productQuantity + 1);
    } else {
      if (productQuantity === 1) {
        return;
      }
      setProductQuantity(productQuantity - 1);
    }
  };

  return (
    <div>
      <h2 className="font-bold leading-120 text-primary-foreground [font-size:_clamp(30px,4vw,48px)]">
        {product_name}
      </h2>
      <div className="mb-[22px] mt-3 flex justify-between">
        <h5 className="text-2xl font-bold text-primary-foreground">${price}</h5>
        <div className="flex cursor-pointer items-center gap-2">
          <Rating star={rating} /> <span className="font-semibold">(13 reviews)</span>
        </div>
      </div>
      <p>{product_overview}</p>
      <div className="mt-[45px] flex max-w-56 flex-col gap-[18px] sm:max-w-full sm:flex-row">
        <div className="flex min-h-14 max-w-44 items-center justify-center gap-2 border-[2px] border-primary px-4 sm:w-full">
          <span
            className="flex h-full cursor-pointer items-center justify-center px-7 py-3"
            onClick={() => handleProdcutQuantity("decrement")}>
            <Minus />
          </span>
          <input
            value={productQuantity}
            readOnly
            className="flex max-w-8 justify-center border-0 text-center text-2xl font-bold outline-none"
          />
          <span
            className="flex h-full cursor-pointer items-center justify-center px-7 py-3"
            onClick={() => handleProdcutQuantity("increment")}>
            <Plus />
          </span>
        </div>
        <ButtonFill
          onClick={() =>
            dispatch(addToCart({ id, quantity: productQuantity, product_img, product_name, price }))
          }
          className={"px-7.5"}>
          Add to cart
        </ButtonFill>
      </div>
      <ul className="mt-[45px]">
        <li className="mb-2.5 flex gap-2 text-lg">
          <span className="inline-block min-w-[111px]">SKU: </span>
          <span>005</span>
        </li>
        <li className="mb-2.5 flex gap-2 text-lg">
          <span className="inline-block min-w-[111px]">CATEGORY: </span>
          <Link
            href={"#"}
            className="hover-underline relative inline-block after:absolute after:bottom-1 after:left-0 after:h-[1px] after:w-full after:bg-primary">
            <span>ACCESSORIES</span>
          </Link>
        </li>
        <li className="flex gap-2 text-lg">
          <span className="inline-block min-w-[111px]">TAGS: </span>
          <Link
            href={""}
            className="hover-underline relative inline-block after:absolute after:bottom-1 after:left-0 after:h-[1px] after:w-full after:bg-primary">
            <span>LAMP</span>
          </Link>
          ,
          <Link
            href={""}
            className="hover-underline relative inline-block after:absolute after:bottom-1 after:left-0 after:h-[1px] after:w-full after:bg-primary">
            <span>LIGHTING</span>
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default ProductOverview;
