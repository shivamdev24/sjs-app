// import { NextResponse, type NextRequest } from "next/server";

// export function proxy(request: NextRequest) {
//   const { pathname } = request.nextUrl;

//   const isAdminRoute = pathname.startsWith("/admin");
//   const isDashboardRoute = pathname.startsWith("/dashboard");

//   const isProtectedRoute = isAdminRoute || isDashboardRoute;

//   // TODO: Add custom session-token validation.
//   // Do not treat the mere presence of a cookie as proof of authentication.

//   if (isProtectedRoute) {
//     const loginUrl = new URL("/auth/login", request.url);

//     loginUrl.searchParams.set("callbackUrl", pathname + request.nextUrl.search);

//     return NextResponse.redirect(loginUrl);
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ["/admin/:path*", "/dashboard/:path*"],
// };

import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const token = request.cookies.get("astro_session")?.value;

  if (!token) {
    const loginUrl = new URL("/login", request.url);

    loginUrl.searchParams.set("callbackUrl", pathname + search);

    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*"],
};
