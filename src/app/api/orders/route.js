import pool from "../../../lib/db";

export async function POST(request) {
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

    return Response.json({ message: "Order added" }, { status: 201 });
  } catch (error) {
    console.error("Order error:", error);
    return Response.json({ message: "Could not add order" }, { status: 500 });
  }
}
export async function GET() {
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