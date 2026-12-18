"use client";

import { useEffect, useState } from "react";


export default function Home() {

  const [units, setUnits] = useState([]);
  const [selectedUnit, setSelectedUnit] = useState("");
  const [buyerName, setBuyerName] = useState("");
  const [cakeSizes, setCakeSizes] = useState([]);
const [quantity400, setQuantity400] = useState(0);
const [quantity800, setQuantity800] = useState(0);
const [paid, setPaid] = useState(false);
const [orders, setOrders] = useState([]);
const [searchTerm, setSearchTerm] = useState("");
const [paymentFilter, setPaymentFilter] = useState("all");

const filteredOrders = orders.filter((order) => {
  const matchesSearch = order.buyer_name
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesPayment =
    paymentFilter === "all" ||
    (paymentFilter === "paid" && order.paid === 1) ||
    (paymentFilter === "unpaid" && order.paid === 0);

  return matchesSearch && matchesPayment;
});

async function fetchOrders() {
  const response = await fetch("/api/orders");
  const data = await response.json();

  setOrders(data);
}

async function handleSubmit() {

  const response = await fetch("/api/orders", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    buyerName,
    unitId: Number(selectedUnit),
    quantity400,
    quantity800,
    paid,
  }),
});

const data = await response.json();

if (response.ok) {
  alert("Order saved successfully!");
  fetchOrders();
setBuyerName("");
setSelectedUnit("");
setQuantity400(0);
setQuantity800(0);
setPaid(false);

} else {
  alert(data.message || "Something went wrong");
}

}


const cake400 = cakeSizes.find(
  (size) => size.label === "400 g"
);

const cake800 = cakeSizes.find(
  (size) => size.label === "800 g"
);

const totalAmount =
  (Number(cake400?.price || 0) * quantity400) +
  (Number(cake800?.price || 0) * quantity800);

  useEffect(() => {
  async function fetchUnits() {
    const response = await fetch("/api/units");
    const data = await response.json();

    setUnits(data);

    const sizeResponse = await fetch("/api/size");
const sizeData = await sizeResponse.json();

setCakeSizes(sizeData);
  }

  fetchOrders();

  fetchUnits();
}, []);
  return (
    <main>
      <h1>Cake Sales</h1>
      <p>Record cake purchases</p>
<div>
  <label htmlFor="buyerName">Buyer Name</label>
  <input
  type="text"
  id="buyerName"
  placeholder="Enter buyer's name"
  value={buyerName}
  onChange={(e) => setBuyerName(e.target.value)}
/>
</div>

<div>
  <label htmlFor="unit">Select Unit</label>

  <select
  id="unit"
  value={selectedUnit}
  onChange={(e) => setSelectedUnit(e.target.value)}
>
    <option value="">Choose a unit</option>

    {units.map((unit) => (
      <option key={unit.id} value={unit.id}>
        {unit.name}
      </option>
    ))}
  </select>
</div>

<div>
  <label htmlFor="quantity400">400 g Quantity</label>

  <input
    type="number"
    id="quantity400"
    min="0"
    value={quantity400}
    onChange={(e) => setQuantity400(Number(e.target.value))}
  />
</div>

<div>
  <label htmlFor="quantity800">800 g Quantity</label>

  <input
    type="number"
    id="quantity800"
    min="0"
    value={quantity800}
    onChange={(e) => setQuantity800(Number(e.target.value))}
  />
</div>


<div>
  <h3>Price Summary</h3>

  <p>400 g: ₹{Number(cake400?.price || 0)} × {quantity400}</p>

  <p>800 g: ₹{Number(cake800?.price || 0)} × {quantity800}</p>

  <h3>Total Amount</h3>
  <p>₹{totalAmount.toFixed(2)}</p>
</div>

<div>
  <label htmlFor="paid">Payment Status</label>

  <select
    id="paid"
    value={paid ? "1" : "0"}
    onChange={(e) => setPaid(e.target.value === "1")}
  >
    <option value="0">Unpaid</option>
    <option value="1">Paid</option>
  </select>
</div>

<button onClick={handleSubmit}>
  Save Order
</button>
<h2>All Orders</h2>

<input
  type="text"
  placeholder="Search by buyer name..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>

{orders.map((order) => (
  <div key={order.id}>
    <p>Buyer: {order.buyer_name}</p>
    <p>Unit: {order.unit_name}</p>
    <p>400 g: {order.quantity_400}</p>
    <p>800 g: {order.quantity_800}</p>
    <p>Status: {order.paid ? "Paid" : "Unpaid"}</p>
    <p>
  Amount: ₹
  {(
    order.quantity_400 * order.price_400_at_sale +
    order.quantity_800 * order.price_800_at_sale
  ).toFixed(2)}
</p>
    <hr />
  </div>
))}

    </main>
  );
}