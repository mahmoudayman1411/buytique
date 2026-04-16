"use server"

import { signUpType } from "@/schemas/signUp"

export async function signUp(data: signUpType) {
    const res = await fetch(process.env.NEXT_PUBLIC_BASE_URL + "/api/v1/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    const result = await res.json()


    return result.message
}