import { NextResponse } from "next/server";

export function proxy(request) {
  const user = process.env.APP_USER;
  const password = process.env.APP_PASSWORD;
  const header = request.headers.get("authorization");

  if (user && password && header === "Basic " + btoa(`${user}:${password}`)) {
    return NextResponse.next();
  }

  return new NextResponse("Login required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Cake Sales"' },
  });
}



export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|logo.png.jpeg).*)"],
};