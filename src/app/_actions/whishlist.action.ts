"use server"

import { getMyToken } from "@/utils/getMyToken"

export async function addToFav(productId: string) {
  const token = await getMyToken()

  const res = await fetch(process.env.NEXT_PUBLIC_BASE_URL + "/api/v1/wishlist", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token: token as string,
    },
    body: JSON.stringify({ productId }),
  })

  return res.json()
}

export async function removeFromFav(productId: string) {
  const token = await getMyToken()

  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/wishlist/${productId}`, {
    method: "DELETE",
    headers: {
      token: token as string,
    },
  })

  return res.json()
}


export async function getLoggedUserWishlist() {
  const token = await getMyToken()

  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/wishlist`, {
    method: "GET",
    headers: {
      token: token as string,
    },
    cache: "no-store", 
  })

  return res.json()
}