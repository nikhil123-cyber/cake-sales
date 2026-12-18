import pool from "../../../lib/db";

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