export { auth as middleware } from "next-auth/middleware";

export const config = {
  matcher: [
    "/profile/:path*",
    "/home/:path*",
    "/matches/:path*",
    "/pipeline/:path*",
    "/saved/:path*",
    "/analytics/:path*",
    "/resumes/:path*",
    "/jobs/:path*",
    "/api/profile/:path*",
    "/api/resumes/:path*",
    "/api/scans/:path*",
    "/api/recommendations/:path*",
    "/api/applications/:path*",
    "/api/dashboard/:path*",
    "/api/goals/:path*"
  ]
};
