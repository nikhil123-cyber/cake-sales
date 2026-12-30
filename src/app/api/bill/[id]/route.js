import pool from "../../../../lib/db";
import { createBillsPdf } from "../../../../lib/bill";
import { requireLogin } from "@/lib/session";

export async function GET(request, { params }) {
  const denied = await requireLogin(request);
  if (denied) return denied;

  try {
    const { id } = await params;
    const orderId = Number(id);

    if (!Number.isInteger(orderId) || orderId <= 0) {
      return Response.json({ message: "Invalid order" }, { status: 400 });
    }

    const [rows] = await pool.execute(
      `SELECT orders.*, units.name AS unit_name
       FROM orders
       JOIN units ON orders.unit_id = units.id
       WHERE orders.id = ?`,
      [orderId]
    );

    if (rows.length === 0) {
      return Response.json({ message: "Order not found" }, { status: 404 });
    }

    const pdfBytes = await createBillsPdf(rows);

    return new Response(pdfBytes, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="bill-${orderId}.pdf"`,
      },
    });
  } catch (error) {
    console.error("Bill error:", error);
    return Response.json({ message: "Could not create bill" }, { status: 500 });
  }
}