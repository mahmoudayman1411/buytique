import { getToken } from "next-auth/jwt"
import { NextRequest, NextResponse } from "next/server"

export async function middleware(req: NextRequest) {
  const token = await getToken({
  req,
  secret: process.env.BETTER_AUTH_SECRET,
})

  const { pathname } = req.nextUrl

  const isAuthPage =
    pathname === "/login" || pathname === "/signup"


  if (token && isAuthPage) {
    return NextResponse.redirect(new URL("/", req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/login", "/signup"],
}