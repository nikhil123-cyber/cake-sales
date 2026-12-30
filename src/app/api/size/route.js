import pool from "../../../lib/db";
import { requireLogin } from "@/lib/session";

export async function GET() {
  try {
   const [rows] = await pool.execute(
  "SELECT id, label, price FROM cake_sizes"
);
    return Response.json(rows);
  } catch (error) {
    console.error("Sizes error:", error);
    return Response.json({ message: "Database error" }, { status: 500 });
  }
}