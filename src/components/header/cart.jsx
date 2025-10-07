import Image from "next/image";
import React, { useEffect } from "react";
import ButtonFill from "../ui/buttons/buttonFill";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { removeToCart } from "@/redux/addToCartSlice";
import { countCartProductQuantity } from "@/lib/utils";
import { staticBluarDataUrl } from "@/lib/staticBluarDataUrl";

const Cart = ({ setCartActive, cartActive }) => {
  const { products } = useSelector((state) => state.addToCart);
  const dispatch = useDispatch();

  const totalPrice = products.reduce(
    (total, product) => total + product?.price * product?.quantity,
    0,
  );

  return (
    <>
      <div
        onClick={() => setCartActive(false)}
        className={`fixed right-0 top-0 z-30 h-full w-full bg-overlay transition-all ${cartActive ? "visible" : "invisible"}`}></div>
      <div
        className={`fixed top-0 z-40 max-h-screen min-h-screen w-full max-w-[552px] overflow-y-auto bg-background px-5 py-16 transition-all duration-700 2sm:px-17.5 2sm:py-30 ${cartActive ? "right-0" : "-right-full"}`}>
        <div className="flex items-center justify-between">
          <h5 className="text-xl font-bold text-primary-foreground">
            Your Cart ({countCartProductQuantity(products)})
          </h5>
          <p
            className="cursor-pointer text-xl font-bold text-primary-foreground"
            onClick={() => setCartActive(false)}>
            Close (X)
          </p>
        </div>
        <div className="h-[calc(100vh - 270px] flex flex-col justify-between">
          <div className="mt-[62px]">
            {products.length === 0 && (
              <h3 className="text-4xl font-extrabold 2sm:text-6xl">No Product your cart</h3>
            )}
            <ul>
              {products.map(({ id, price, product_img, product_name, quantity }, index) => {
                return (
                  <li key={index} className="mb-[22px] flex items-center justify-between last:mb-0">
                    <div className="flex items-center gap-6">
                      <Image
                        src={product_img.src}
                        loading="lazy"
                        placeholder="blur"
                        blurDataURL={staticBluarDataUrl}
                        width={"106"}
                        height={"126"}
                        alt="shop img"
                      />
                      <div>
                        <p className="mb-[13px] text-xl font-bold text-primary-foreground">
                          {product_name}
                        </p>
                        <span className="inline-block text-lg text-primary-foreground">
                          Qty{" "}
                          <span className="ml-[22px] inline-block text-xl font-bold">
                            {quantity}
                          </span>{" "}
                        </span>
                      </div>
                    </div>
                    <div>
                      <p
                        onClick={() => dispatch(removeToCart(id))}
                        className="mb-[13px] cursor-pointer text-end text-xl text-primary-foreground">
                        (X)
                      </p>
                      <span className="text-end text-xl font-bold text-primary-foreground">
                        ${price}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="mt-14">
            <div className="flex items-center justify-between">
              <h5 className="text-xl font-bold text-primary-foreground">Subtotal:</h5>
              <h5 className="text-xl font-bold text-primary-foreground">${totalPrice}</h5>
            </div>
            <div className="mt-7 flex items-center gap-[27px]">
              <ButtonFill className={"w-full justify-center px-7.5 py-2.5"}>
                <Link href={"/cart"} onClick={() => setCartActive(false)}>
                  View Cart
                </Link>
              </ButtonFill>
              <ButtonFill
                className={
                  "w-full justify-center px-7.5 py-2.5 text-primary-foreground after:bg-secondary"
                }>
                <Link href={"/checkout"} onClick={() => setCartActive(false)}>
                  Checkout
                </Link>
              </ButtonFill>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;
