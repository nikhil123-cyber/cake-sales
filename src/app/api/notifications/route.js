import pool from "../../../lib/db";
import { requireLogin } from "@/lib/session";

export async function GET(request) {
  const denied = await requireLogin(request);
  if (denied) return denied;

  const [rows] = await pool.execute(
    "SELECT * FROM notifications ORDER BY id DESC LIMIT 50"
  );
  return Response.json(rows);
}