import pool from "../../../lib/db";
import { createBillsPdf } from "../../../lib/bill";
import { requireLogin } from "@/lib/session";

export async function GET(request) {
  const denied = await requireLogin(request);
  if (denied) return denied;

  try {
    const unit = new URL(request.url).searchParams.get("unit");
    const unitId = Number(unit);
    const hasUnit = unit && Number.isInteger(unitId) && unitId > 0;

    const [rows] = await pool.execute(
      `SELECT orders.*, units.name AS unit_name
       FROM orders
       JOIN units ON orders.unit_id = units.id
       ${hasUnit ? "WHERE orders.unit_id = ?" : ""}
       ORDER BY units.name, orders.buyer_name`,
      hasUnit ? [unitId] : []
    );

    if (rows.length === 0) {
      return Response.json({ message: "No orders found" }, { status: 404 });
    }

    const pdfBytes = await createBillsPdf(rows);

    return new Response(pdfBytes, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'inline; filename="all-bills.pdf"',
      },
    });
  } catch (error) {
    console.error("Bills error:", error);
    return Response.json({ message: "Could not create bills" }, { status: 500 });
  }
}