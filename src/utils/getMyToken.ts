import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getMyToken() {
  const myCookies = await cookies()

  const tokenFromCookies = 
    myCookies.get("next-auth.session-token")?.value || 
    myCookies.get("__Secure-next-auth.session-token")?.value;

  if (!tokenFromCookies) {
    return null
  }

  const myToken = await decode({
    token: tokenFromCookies, 
    secret: process.env.NEXTAUTH_SECRET!
  })

  return myToken?.realToken
}