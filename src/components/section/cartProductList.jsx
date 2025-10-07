"use client";
import React from "react";
import Image from "next/image";
import { FaMinus, FaPlus } from "react-icons/fa6";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  dicrementProductQuentity,
  incrementProductQuentity,
  removeToCart,
} from "@/redux/addToCartSlice";

import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const CartProductList = () => {
  const { products } = useSelector((state) => state.addToCart);
  const dispatch = useDispatch();
  return (
    <div>
      <Table className="min-w-[900px] xl:min-w-full">
        <TableHeader>
          <TableRow>
            <TableHead className="text-muted-foreground max-w-72 text-xl font-bold">
              Products
            </TableHead>
            <TableHead className="text-muted-foreground min-w-25 text-xl font-bold">
              Price
            </TableHead>
            <TableHead className="text-muted-foreground min-w-40 text-xl font-bold">
              Quantity
            </TableHead>
            <TableHead className="text-muted-foreground min-w-25 text-xl font-bold">
              Total
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map(({ id, price, product_img, product_name, quantity }) => {
            const totalPrice = (price * quantity).toFixed(2);

            return (
              <TableRow key={id}>
                <TableCell className="flex max-w-72 items-center gap-[34px] px-0 py-5">
                  <Image src={product_img} width={100} height={120} alt="product" />
                  <b className="text-muted-foreground text-xl font-bold">{product_name}</b>
                </TableCell>
                <TableCell className="text-muted-foreground px-0 py-5 text-xl font-bold">
                  ${price}
                </TableCell>
                <TableCell className="px-0 py-5">
                  <div className="text-muted-foreground flex max-w-[143px] items-center gap-7.5 border border-primary px-6 py-2 text-xl font-bold">
                    <FaPlus
                      className="cursor-pointer font-bold"
                      onClick={() => dispatch(incrementProductQuentity(id))}
                    />
                    {quantity}
                    <FaMinus
                      className="cursor-pointer font-bold"
                      onClick={() => dispatch(dicrementProductQuentity(id))}
                    />
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground px-0 py-5 text-xl font-bold">
                  ${totalPrice}
                </TableCell>
                <TableCell
                  className="text-muted-foreground cursor-pointer px-0 py-5 text-xl"
                  onClick={() => dispatch(removeToCart(id))}>
                  (x)
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
      <div>
        <span className="block h-[1px] w-full bg-border"></span>
        <div className="mt-8 flex max-w-[522px] items-center gap-3 lg:gap-5">
          <Input
            type={"text"}
            placeholder={"Coupon code"}
            className={"max-h-[62px] rounded-none border-secondary py-3 text-lg lg:py-4"}
          />
          <Button>Apply coupon</Button>
        </div>
      </div>
    </div>
  );
};

export default CartProductList;
