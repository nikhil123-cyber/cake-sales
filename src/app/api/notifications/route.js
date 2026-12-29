import pool from "../../../lib/db";

export async function GET() {
  const [rows] = await pool.execute(
    "SELECT * FROM notifications ORDER BY id DESC LIMIT 50"
  );
  return Response.json(rows);
}