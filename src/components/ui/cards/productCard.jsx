"use client";
import Image from "next/image";
import ShopCart from "@/assets/icons/shopCart";
import Rating from "../rating";
import { cn } from "@/lib/utils";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/addToCartSlice";
import Link from "next/link";
import { staticBluarDataUrl } from "@/lib/staticBluarDataUrl";

const ProductCard = ({ product_img, product_name, price, rating, text_muted, bg_muted, id }) => {
  const dispatch = useDispatch();

  return (
    <div className="group">
      <div className="relative">
        <div className="absolute z-10 flex h-full w-full items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100">
          <button
            onClick={() =>
              dispatch(addToCart({ id, quantity: 1, product_img, product_name, price }))
            }
            className={cn(
              `relative z-10 flex items-center gap-2.5 overflow-hidden whitespace-nowrap border-2 border-white px-[25px] py-2.5 text-white after:absolute after:bottom-0 after:left-0 after:top-0 after:z-[-1] after:bg-primary hover:border-primary after:${bg_muted} text-secondary-foreground transition-all duration-500 after:w-0 after:transition-all after:duration-500 hover:text-secondary-foreground hover:after:w-full`,
            )}>
            Add Cart <ShopCart height={"24"} width={"24"} />
          </button>
        </div>
        <div className="relative after:absolute after:left-1/2 after:top-1/2 after:flex after:h-0 after:w-0 after:-translate-x-1/2 after:-translate-y-1/2 after:items-center after:justify-center after:bg-[rgba(37,_59,_47,_0.38)] after:opacity-0 after:transition-all after:duration-500 after:group-hover:h-full after:group-hover:w-full after:group-hover:opacity-100 after:group-hover:blur-sm">
          <Image
            src={product_img}
            loading="lazy"
            placeholder="blur"
            blurDataURL={staticBluarDataUrl}
            alt={product_name}
            className="h-full max-h-[506px] w-full"
          />
        </div>
      </div>
      <div className="mt-[21px] flex justify-between">
        <div>
          <Link
            href={`/product-single`}
            className={cn(
              `hover-underline text-2xl font-semibold leading-160 text-primary-foreground ${text_muted}`,
            )}>
            {" "}
            <span>{product_name}</span>{" "}
          </Link>
          <p className={cn(`text-2xl text-primary-foreground ${text_muted}`)}>${price}</p>
        </div>
        <div className="mt-2">
          <Rating star={rating} />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
