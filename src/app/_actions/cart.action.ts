"use server"

import { ICart } from "@/interfaces/ICart"
import { getMyToken } from "@/utils/getMyToken"

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

export async function getUserCart() : Promise<ICart> {
  const token = await getMyToken()
  const res = await fetch(BASE_URL + "/api/v2/cart", {
    headers: {
      token: token as string,
    },
    cache: "no-store",
  })

  return res.json()
}


export async function addToCart(productId: string) : Promise<ICart> {
  const token = await getMyToken()

  const res = await fetch(BASE_URL + "/api/v2/cart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token: token as string,
    },
    body: JSON.stringify({ productId }),
  })

  return res.json()
}

export async function deleteItemFromCart(productId : string) : Promise<ICart> {
  const token = await getMyToken()

  const res = await fetch(BASE_URL + `/api/v2/cart/${productId}`, {
    headers: {
      token: token as string,
    },
    method:"DELETE",
    
    cache: "no-store",
  })

  return res.json()
}


export async function deleteCart() : Promise<ICart> {
  const token = await getMyToken()

  const res = await fetch(BASE_URL + `/api/v2/cart`, {
    headers: {
      token: token as string,
    },
    method:"DELETE",
    
    cache: "no-store",
  })

  return res.json()
}




export async function updateProductToCart(productId: string, count: number): Promise<ICart> {
  const token = await getMyToken()

  const res = await fetch(`${BASE_URL}/api/v2/cart/${productId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      token: token as string,
    },
    body: JSON.stringify({ count }),
    cache: "no-store",
  })

  return res.json()
}

