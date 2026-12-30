import pool from "../../../lib/db";
import { requireLogin } from "@/lib/session";




async function addNotification(message) {
  try {
    await pool.execute("INSERT INTO notifications (message) VALUES (?)", [message]);
  } catch (error) {
    console.error("Notification error:", error);
  }
}



export async function POST(request) {
  const denied = await requireLogin(request);
  if (denied) return denied;
  try {
    const body = await request.json();
    const buyerName = body.buyerName?.trim();
    const unitId = Number(body.unitId);
   const quantity400 = Number(body.quantity400);
   const quantity800 = Number(body.quantity800);
   const paid = body.paid === true;

   if (!buyerName || !Number.isInteger(unitId) || unitId <= 0) {
  return Response.json(
    { message: "Valid buyer name and unit are required" },
    { status: 400 }
  );
}

   if (
  !Number.isInteger(quantity400) ||
  !Number.isInteger(quantity800) ||
  quantity400 < 0 ||
  quantity800 < 0 ||
  quantity400 > 50 ||
  quantity800 > 50 ||
  (quantity400 === 0 && quantity800 === 0)
) {

  
  return Response.json(
    { message: "Enter valid cake quantities" },
    { status: 400 }
  );
}

const [sizes] = await pool.execute(
  "SELECT id, label, price FROM cake_sizes"
);

const cake400 = sizes.find(
  (size) => size.label === "400 g"
);

const cake800 = sizes.find(
  (size) => size.label === "800 g"
);

if (quantity400 > 0 && !cake400) {
  return Response.json(
    { message: "400 g cake price not found" },
    { status: 400 }
  );
}

if (quantity800 > 0 && !cake800) {
  return Response.json(
    { message: "800 g cake price not found" },
    { status: 400 }
  );
}

const price400 = cake400 ? cake400.price : 0;
const price800 = cake800 ? cake800.price : 0;

 await pool.execute(
  `INSERT INTO orders (
  unit_id,
  buyer_name,
  quantity_400,
  quantity_800,
  price_400_at_sale,
  price_800_at_sale,
  paid
)
VALUES (?, ?, ?, ?, ?, ?, ?)`,
  [
    unitId,
    buyerName,
    quantity400,
    quantity800,
    price400,
    price800,
    paid
  ]
);
await addNotification(`${buyerName}'s order was added ✅`);
    return Response.json({ message: "Order added" }, { status: 201 });
  } catch (error) {
    console.error("Order error:", error);
    return Response.json({ message: "Could not add order" }, { status: 500 });
  }
}
export async function GET(request) {
  const denied = await requireLogin(request);
  if (denied) return denied;
  try {
   const [orders] = await pool.execute(
  `SELECT orders.*, units.name AS unit_name
   FROM orders
   JOIN units ON orders.unit_id = units.id
   ORDER BY orders.id DESC`
);

    return Response.json(orders);
  } catch (error) {
    console.error("Fetch orders error:", error);

    return Response.json(
      { message: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}
export async function PUT(request) {
  const denied = await requireLogin(request);
  if (denied) return denied;
  try {
    const body = await request.json();

    const {
      id,
      buyerName,
      unitId,
      quantity400,
      quantity800,
      paid
    } = body;

    const orderId = Number(id);
const cleanName = buyerName?.trim();
const cleanUnitId = Number(unitId);
const qty400 = Number(quantity400);
const qty800 = Number(quantity800);

if (
  !Number.isInteger(orderId) ||
  orderId <= 0 ||
  !cleanName ||
  !Number.isInteger(cleanUnitId) ||
  cleanUnitId <= 0
) {
  return Response.json(
    { message: "Invalid order details" },
    { status: 400 }
  );
}

if (
  !Number.isInteger(qty400) ||
  !Number.isInteger(qty800) ||
  qty400 < 0 ||
  qty800 < 0 ||
  qty400 > 50 ||
  qty800 > 50 ||
  (qty400 === 0 && qty800 === 0)
) {
  return Response.json(
    { message: "Enter valid cake quantities" },
    { status: 400 }
  );
}

const [existingOrder] = await pool.execute(
  "SELECT id FROM orders WHERE id = ?",
  [orderId]
);

if (existingOrder.length === 0) {
  return Response.json(
    { message: "Order not found" },
    { status: 404 }
  );
}
const [sizes] = await pool.execute(
  "SELECT id, label, price FROM cake_sizes"
);

const cake400 = sizes.find(
  (size) => size.label === "400 g"
);

const cake800 = sizes.find(
  (size) => size.label === "800 g"
);
if (qty400 > 0 && !cake400) {
  return Response.json(
    { message: "400 g cake price not found" },
    { status: 400 }
  );
}

if (qty800 > 0 && !cake800) {
  return Response.json(
    { message: "800 g cake price not found" },
    { status: 400 }
  );
}
await pool.execute(
  `UPDATE orders
   SET
     buyer_name = ?,
     unit_id = ?,
     quantity_400 = ?,
     quantity_800 = ?,
     paid = ?
   WHERE id = ?`,
  [
    cleanName,
    cleanUnitId,
    qty400,
    qty800,
    paid === true,
    orderId
  ]
);
await addNotification(`${cleanName}'s order was updated ✏️`);
return Response.json(
  { message: "Order updated successfully" },
  { status: 200 }
);
  } catch (error) {
    console.error("Update order error:", error);

    return Response.json(
      { message: "Could not update order" },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
   const denied = await requireLogin(request);
  if (denied) return denied;
  try {
    const { searchParams } = new URL(request.url);
    const orderId = Number(searchParams.get("id"));

    if (!Number.isInteger(orderId) || orderId <= 0) {
      return Response.json({ message: "Invalid order id" }, { status: 400 });
    }

    const [found] = await pool.execute(
  "SELECT buyer_name FROM orders WHERE id = ?",
  [orderId]
);

    const [result] = await pool.execute("DELETE FROM orders WHERE id = ?", [orderId]);

    if (result.affectedRows === 0) {
      return Response.json({ message: "Order not found" }, { status: 404 });
    }
await addNotification(`${found[0]?.buyer_name}'s order was deleted 🗑️`);
    return Response.json({ message: "Order deleted" });
  } catch (error) {
    console.error("Delete order error:", error);
    return Response.json({ message: "Could not delete order" }, { status: 500 });
  }
}