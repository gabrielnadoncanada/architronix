import React from "react";
import CartProductList from "@/components/section/cartProductList";

import CalclutCard from "@/components/ui/calclutCard";
import TitleCheckout from "@/components/ui/titleCheckout";

import { productData } from "@/lib/fackData/productData";
import ProductCard from "@/components/ui/cards/productCard";

const Cart = () => {
  return (
    <div className="container">
      <div className="py-15">
        <TitleCheckout size={"8.5xl"}>Cart</TitleCheckout>
      </div>
      <div className="grid grid-cols-1 items-start gap-5 2xl:grid-cols-[auto_427px]">
        <CartProductList />
        <CalclutCard title={"Cart Total"} />
      </div>

      <div className="pb-20 pt-20">
        <span className="mb-3 mt-[7px] block h-[1px] w-full bg-border"></span>
        <div className="mt-10 lg:mt-14 2xl:mt-[70px]">
          <h3 className="text-muted-foreground text-4xl font-bold leading-[1.35]">
            Customers also bought
          </h3>
          <div className="mt-10 grid grid-cols-1 gap-7.5 2sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 2xl:mt-[70px]">
            {productData.slice(0, 3).map(({ id, price, product_img, product_name, rating }) => (
              <ProductCard
                key={id}
                id={id}
                price={price}
                product_img={product_img}
                product_name={product_name}
                rating={rating}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
