import { requireLogin } from "@/lib/session";
import pool from "../../../lib/db";

export async function GET() {
  try {
    const [rows] = await pool.execute("SELECT * FROM units");
    return Response.json(rows);
  } catch (error) {
    console.error("Units error:", error);
    return Response.json({ message: "Database error" }, { status: 500 });
  }
}