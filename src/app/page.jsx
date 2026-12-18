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
const [editingOrderId, setEditingOrderId] = useState(null);
const [searchTerm, setSearchTerm] = useState("");
const [paymentFilter, setPaymentFilter] = useState("all");

const filteredOrders = orders.filter((order) => {
  const matchesSearch = order.buyer_name
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

 const matchesPayment =
  paymentFilter === "all" ||
  (paymentFilter === "paid" && Number(order.paid) === 1) ||
  (paymentFilter === "unpaid" && Number(order.paid) === 0);
  return matchesSearch && matchesPayment;
});
const totalCakesSold = orders.reduce(
  (total, order) =>
    total + Number(order.quantity_400) + Number(order.quantity_800),
  0
);

async function fetchOrders() {
  const response = await fetch("/api/orders");
  const data = await response.json();

  setOrders(data);
}

async function handleSubmit() {

  const response = await fetch("/api/orders", {
  method: editingOrderId ? "PUT" : "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    id: editingOrderId,
    buyerName,
    unitId: Number(selectedUnit),
    quantity400,
    quantity800,
    paid,
  }),
});

const data = await response.json();

if (response.ok) {
 alert(
  editingOrderId
    ? "Order updated successfully!"
    : "Order added successfully!"
);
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
  setEditingOrderId(null);

  fetchUnits();
}, []);
  return (
    <main className="min-h-screen bg-[#faf7f0] text-[#26352c]">
      
      <div  className="min-h-screen bg-[#f5f7f4] px-4 py-8">

        <header className="bg-[#174b35] text-white px-6 py-8 rounded-b-2xl shadow-lg">

  <div className="max-w-6xl mx-auto">
    <p className="text-[#d4ad55] text-sm font-semibold tracking-widest uppercase">
      Christmas Celebration 2026
    </p>

    <h1 className="text-3xl md:text-4xl font-bold mt-2">
      Christmas Cake Sale 🎄☃️
    </h1>

    <p className="text-green-100 mt-2">
      Spreading joy, love and sweetness this Christmas.
    </p>
  </div>

</header>
        
  <section className="max-w-6xl mx-auto px-6 py-8">

  <h2 className="text-2xl font-bold text-[#174b35] mb-6">
    Cake Sales Summary
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

    <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-[#a32332]">
      <p className="text-gray-500 text-sm">400 g Cakes Sold</p>
      <h3 className="text-3xl font-bold text-[#a32332] mt-2">
        {orders.reduce((total, order) => total + Number(order.quantity_400), 0)}
      </h3>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-[#174b35]">
      <p className="text-gray-500 text-sm">800 g Cakes Sold</p>
      <h3 className="text-3xl font-bold text-[#174b35] mt-2">
        {orders.reduce((total, order) => total + Number(order.quantity_800), 0)}
      </h3>
    </div>

    <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-[#d4ad55]">
      <p className="text-gray-500 text-sm">Total Cakes Sold</p>
      <h3 className="text-3xl font-bold text-[#d4ad55] mt-2">
        {totalCakesSold}
      </h3>
    </div>

  </div>
</section>
  
  
</div>
<section className="max-w-6xl mx-auto px-6 pb-10">
  <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md border border-gray-100">
<h2 className="text-2xl font-bold text-[#174b35] mb-6">
  Record Cake Purchases 🎂
</h2>

<div className="mb-5">
 <label htmlFor="buyerName" className="block text-sm font-semibold text-gray-700">
  Buyer Name
</label>
  <input
  type="text"
  id="buyerName"
  placeholder="Enter buyer's name"
  value={buyerName}
  onChange={(e) => setBuyerName(e.target.value)}
/>
</div>

<div>
  <label htmlFor="unit" className="block text-sm font-semibold text-gray-700">
  Select Unit
</label>
  <select
  id="unit"
  value={selectedUnit}
  onChange={(e) => setSelectedUnit(e.target.value)}
   className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-xl bg-white outline-none focus:ring-2 focus:ring-[#174b35] transition"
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
  <label htmlFor="quantity400" className="block text-sm font-semibold text-gray-700">400 g Quantity</label>

  <input
    type="number"
    id="quantity400"
    min="0"
    value={quantity400}
    onChange={(e) => setQuantity400(Number(e.target.value))}
    className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-[#174b35] transition"
  />
</div>

<div>
  <label htmlFor="quantity800" className="block text-sm font-semibold text-gray-700">800 g Quantity</label>

  <input
    type="number"
    id="quantity800"
    min="0"
    value={quantity800}
    onChange={(e) => setQuantity800(Number(e.target.value))}
    className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-[#174b35] transition"
  />
</div>


<div className="mt-6 p-5 bg-[#faf7f0] rounded-xl border border-[#e8dfc9]">

  <h3 className="text-lg font-bold text-[#174b35] mb-4">
    Price Summary
  </h3>

  <div className="flex justify-between text-gray-600 mb-3">
    <p>400 g × {quantity400}</p>
    <p>₹{(Number(cake400?.price || 0) * quantity400).toFixed(2)}</p>
  </div>

  <div className="flex justify-between text-gray-600 mb-4">
    <p>800 g × {quantity800}</p>
    <p>₹{(Number(cake800?.price || 0) * quantity800).toFixed(2)}</p>
  </div>

  <div className="border-t border-[#e8dfc9] pt-4 flex justify-between items-center">
    <h3 className="font-bold text-[#174b35]">Total Amount</h3>
    <p className="text-2xl font-bold text-[#a32332]">
      ₹{totalAmount.toFixed(2)}
    </p>
  </div>

</div>

<div>
  <label htmlFor="paid"
  className="block text-sm font-semibold text-gray-700">Payment Status</label>

  <select
    id="paid"
    value={paid ? "1" : "0"}
    onChange={(e) => setPaid(e.target.value === "1")}
    className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-xl bg-white outline-none focus:ring-2 focus:ring-[#174b35] transition"

  >
    <option value="0">Unpaid</option>
    <option value="1">Paid</option>
  </select>
</div>

<button onClick={handleSubmit} className="w-full mt-6 bg-[#174b35] text-white font-semibold py-3 rounded-xl hover:bg-[#103b29] transition shadow-md">
  {editingOrderId ? "Update Order" : "Save Order"}
  
</button>


{editingOrderId && (
  <button onClick={() => {
    setEditingOrderId(null);
    setBuyerName("");
    setSelectedUnit("");
    setQuantity400(0);
    setQuantity800(0);
    setPaid(false);
  }}
  className="w-full mt-3 border border-gray-300 text-gray-600 font-semibold py-3 rounded-xl hover:bg-gray-100 transition">
    Cancel Edit
  </button>
)}

  </div>
</section>
<section className="max-w-6xl mx-auto px-6 pb-10">
  <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md border border-gray-100">
<h2 className="text-2xl font-bold text-[#174b35] mb-6">
  All Cake Orders 📋
</h2>
  </div>
</section>

<input
  type="text"
  placeholder="Search by buyer name..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-[#174b35] focus:border-[#174b35] transition"
/>
<select className="w-full mt-3 px-4 py-3 border border-gray-300 rounded-xl bg-white outline-none focus:ring-2 focus:ring-[#174b35] transition"
  value={paymentFilter}
  onChange={(e) => setPaymentFilter(e.target.value)}
>
  <option value="all">All Orders</option>
  <option value="paid">Paid</option>
  <option value="unpaid">Unpaid</option>
</select>

{filteredOrders.map((order) => (
  <div key={order.id}
  className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-4">
    <p className="text-lg font-bold text-[#174b35] mb-2">Buyer: {order.buyer_name}</p>
   <p className="text-sm text-gray-600 mb-2">
  Unit: <span className="font-semibold text-gray-800">{order.unit_name}</span>
</p>

<p className="text-sm text-gray-600 mb-2">
  400 g Cakes: <span className="font-semibold text-gray-800">{order.quantity_400}</span>
</p>

<p className="text-sm text-gray-600 mb-2">
  800 g Cakes: <span className="font-semibold text-gray-800">{order.quantity_800}</span>
</p>
<p className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-semibold ${
  order.paid
    ? "bg-green-100 text-green-700"
    : "bg-red-100 text-red-700"
}`}>
  {order.paid ? "Paid" : "Unpaid"}
</p>
    <button onClick={() => {
     
  setEditingOrderId(order.id);
  setBuyerName(order.buyer_name);
  setSelectedUnit(String(order.unit_id));
  setQuantity400(Number(order.quantity_400));
  setQuantity800(Number(order.quantity_800));
  setPaid(Number(order.paid) === 1);
}}
className="mt-4 ml-3 px-5 py-2 bg-red-100 text-shadow-blue-400 font-semibold rounded-lg hover:bg-red-200 transition">
  Edit
</button>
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