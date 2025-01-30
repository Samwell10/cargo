"use server";
import { NextResponse, NextRequest } from "next/server";

const authPages = ["/login", "/signup"];
const protectedPaths = [/^\/(\/.*)?$/, /^\/document(\/.*)?$/, /^\/communication(\/.*)?$/,/^\/payment(\/.*)?$/, /^\/onboarding(\/.*)?$/];
const kycRedirectPath = "/onboarding/kyc";

export async function middleware(request: NextRequest) {
    const token = request.cookies.get("access_token")?.value;
    const userCookie = request.cookies.get("user")?.value;

    // Helper function to validate token
    const isTokenValid = (token: string | undefined) => token && token !== "undefined";

    // Check if the current path is an auth page
    const isAuthPage = authPages.includes(request.nextUrl.pathname);

    // Parse the user data from the cookie
    let user;
    try {
        user = userCookie ? JSON.parse(userCookie) : null;
        // console.log(user)
    } catch (error) {
        console.error("Error parsing user cookie:", error);
        return NextResponse.redirect(new URL("/login", request.url));
    }

    // If no token and accessing a protected page, redirect to login
    const isProtected = protectedPaths.some((path) => path.test(request.nextUrl.pathname));
    // console.log(request.nextUrl.pathname)
    if (!isTokenValid(token) && isProtected) {
        const url = new URL("/login", request.url);
        url.searchParams.set("redirect", request.nextUrl.pathname); // Store the original path as 'redirect'
        return NextResponse.redirect(url);
    }

    // If token exists and accessing an auth page, redirect to KYC or home
    if (isTokenValid(token) && isAuthPage) {
        const destination = user?.kyc_status === "Not Submittd" || user?.kyc_status === "Not Veriied" ? kycRedirectPath : "/";
        return NextResponse.redirect(new URL(destination, request.url));
    }

    // Redirect to KYC if the user is logged in but not verified
    if (isTokenValid(token) && user?.kyc_status === "Not Submtted" || user?.kyc_status === "Not Verfied" && request.nextUrl.pathname !== kycRedirectPath) {
        return NextResponse.redirect(new URL(kycRedirectPath, request.url));
    }

    // Restrict access to admin pages for non-admin users
    if (request.nextUrl.pathname.startsWith("/admin") && user?.role !== "admin") {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next(); // Allow access if conditions are met
}

export const config = {
    matcher: [
        "/",
        "/login",
        "/signup",
        "/onboarding/:path*", // All routes starting with /onboarding
        "/document/:path*",   // All routes starting with /document
        "/payment/:path*",    // All routes starting with /payment
        "/admin/:path*",      // All routes starting with /admin
        "/verify/:path*",

    ]
};
