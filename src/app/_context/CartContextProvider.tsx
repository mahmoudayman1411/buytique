"use client";

import React, { createContext, ReactNode, useEffect, useState } from "react";

import { ICart, ICartItem } from "@/interfaces/ICart";

export const cartContext = createContext({});
interface wishlist{
  count:number
}

export default function CartContextProvider({
  children,
  cart,
  wishlist
}: {
  children: ReactNode;
  cart: ICart;
  wishlist : wishlist ;
}) {
  const [numOfwishs, setnumOfwishs] = useState(wishlist?.count);
  const [numOfCartItems, setnumOfCartItems] = useState(cart?.numOfCartItems);
  const [cartId, setcartId] = useState(cart?.cartId);
  const [totalPriceOfCart, settotalPriceOfCart] = useState(
    cart?.data?.totalCartPrice,
  );
  const [cartProducts, setcartProducts] = useState<ICartItem[]>(
    cart?.data?.products,
  );

  return (
    <cartContext.Provider
      value={{
        numOfCartItems,
        setnumOfCartItems,
        totalPriceOfCart,
        settotalPriceOfCart,
        cartProducts,
        setcartProducts,
        cartId,
        setcartId,
        numOfwishs, setnumOfwishs
      }}
    >
      {children}
    </cartContext.Provider>
  );
}
