import { auth } from "./auth";

export async function requireLogin(request) {
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session) {
    return Response.json({ message: "Login required" }, { status: 401 });
  }
  return null;
}