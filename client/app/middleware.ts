import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/server/server";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ตรวจ session ผ่าน better-auth helper
  const session = await auth.api.getSession({ headers: request.headers });

  const isAuthed = !!session?.user;
  const isProfileComplete = !!(session?.user as any)?.profileComplete;

  // 1. ยังไม่ login → redirect ไป /auth
  if (!isAuthed) {
    if (pathname.startsWith("/dashboard") || pathname === "/auth/complete-profile") {
      return NextResponse.redirect(new URL("/auth", request.url));
    }
    return NextResponse.next();
  }

  // 2. Login แล้ว แต่ profile ยังไม่ครบ → force ไป complete-profile
  if (isAuthed && !isProfileComplete) {
    if (pathname.startsWith("/dashboard")) {
      return NextResponse.redirect(new URL("/auth/complete-profile", request.url));
    }
  }

  if (isAuthed && isProfileComplete) {
    if (pathname === "/auth" || pathname === "/auth/complete-profile") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/auth/complete-profile",
    "/auth",
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
