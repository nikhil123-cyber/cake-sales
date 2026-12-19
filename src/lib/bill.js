import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const GREEN = rgb(0.09, 0.29, 0.21);
const RED = rgb(0.64, 0.14, 0.2);
const GRAY = rgb(0.4, 0.4, 0.4);

// Standard PDF fonts only support basic Latin characters
function clean(text) {
  return String(text ?? "").replace(/[^\x20-\x7E]/g, "?");
}

function drawBill(pdf, order, font, bold) {
  const page = pdf.addPage([420, 595]);
  const left = 40;
  const right = 380;
  let y = 540;

  const text = (str, x, size, f = font, color = rgb(0, 0, 0)) =>
    page.drawText(clean(str), { x, y, size, font: f, color });

  const textRight = (str, size, f = font, color = rgb(0, 0, 0)) => {
    const s = clean(str);
    const w = f.widthOfTextAtSize(s, size);
    page.drawText(s, { x: right - w, y, size, font: f, color });
  };

  text("Christmas Cake Sale 2026", left, 20, bold, GREEN);
  y -= 22;
  text("Bill / Receipt", left, 12, font, GRAY);
  y -= 30;

  const date = new Date(order.created_at).toLocaleDateString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  text(`Order No: ${order.id}`, left, 11);
  textRight(`Date: ${date}`, 11);
  y -= 20;
  text(`Buyer: ${order.buyer_name}`, left, 13, bold);
  y -= 18;
  text(`Unit: ${order.unit_name}`, left, 11, font, GRAY);
  y -= 20;

  page.drawLine({
    start: { x: left, y },
    end: { x: right, y },
    thickness: 1,
    color: GREEN,
  });
  y -= 22;

  text("Item", left, 10, bold, GRAY);
  text("Qty", 200, 10, bold, GRAY);
  text("Price", 255, 10, bold, GRAY);
  textRight("Amount", 10, bold, GRAY);
  y -= 20;

  const rows = [
    ["400 g cake", order.quantity_400, order.price_400_at_sale],
    ["800 g cake", order.quantity_800, order.price_800_at_sale],
  ];

  let total = 0;
  for (const [label, qty, price] of rows) {
    const q = Number(qty);
    const p = Number(price);
    if (q <= 0) continue;
    const amount = q * p;
    total += amount;

    text(label, left, 11);
    text(String(q), 200, 11);
    text(`Rs. ${p.toFixed(2)}`, 255, 11);
    textRight(`Rs. ${amount.toFixed(2)}`, 11);
    y -= 22;
  }

  y -= 4;
  page.drawLine({
    start: { x: left, y },
    end: { x: right, y },
    thickness: 1,
    color: GRAY,
  });
  y -= 26;

  text("Total", left, 14, bold, GREEN);
  textRight(`Rs. ${total.toFixed(2)}`, 14, bold, RED);
  y -= 30;

  const paid = Number(order.paid) === 1;
  text(`Status: ${paid ? "PAID" : "PAYMENT PENDING"}`, left, 12, bold, paid ? GREEN : RED);
  y -= 50;

  text("Thank you and Merry Christmas!", left, 11, font, GRAY);
}

export async function createBillsPdf(orders) {
  const pdf = await PDFDocument.create();
  const font = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);

  for (const order of orders) {
    drawBill(pdf, order, font, bold);
  }

  return pdf.save();
}