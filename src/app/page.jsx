"use client";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";

import { useEffect, useState } from "react";
import BottomNav from "../components/BottomNav";
import AddOrder from "../components/AddOrder";
import OrdersList from "../components/OrdersList";
import Summary from "../components/Summary";
import NotificationBell from "../components/NotificationBell";

export default function Home() {
  const [tab, setTab] = useState("add");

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
  const [unitFilter, setUnitFilter] = useState("");
  const [notice, setNotice] = useState("");

useEffect(() => {
  if (!notice) return;
  const timer = setTimeout(() => setNotice(""), 3000);
  return () => clearTimeout(timer);
}, [notice]);


 const filteredOrders = orders.filter((order) => {
  const matchesSearch = order.buyer_name
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesPayment =
    paymentFilter === "all" ||
    (paymentFilter === "paid" && Number(order.paid) === 1) ||
    (paymentFilter === "unpaid" && Number(order.paid) === 0);

  const matchesUnit =
    !unitFilter || String(order.unit_id) === String(unitFilter);

  return matchesSearch && matchesPayment && matchesUnit;
});

  const totalCakesSold = orders.reduce(
    (total, order) =>
      total + Number(order.quantity_400) + Number(order.quantity_800),
    0
  );

  const cake400 = cakeSizes.find((size) => size.label === "400 g");
  const cake800 = cakeSizes.find((size) => size.label === "800 g");

  const totalAmount =
    Number(cake400?.price || 0) * quantity400 +
    Number(cake800?.price || 0) * quantity800;
    
  async function fetchOrders() {
    const response = await fetch("/api/orders");

    if (response.status === 401) {
      window.location.assign("/login");
      return;
    }
    if (!response.ok) return;

    setOrders(await response.json());
  }

  function resetForm() {
    setEditingOrderId(null);
    setBuyerName("");
    setSelectedUnit("");
    setQuantity400(0);
    setQuantity800(0);
    setPaid(false);
  }

  async function handleSubmit() {
    const wasEditing = Boolean(editingOrderId);

    const response = await fetch("/api/orders", {
      method: wasEditing ? "PUT" : "POST",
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
      setNotice(
        wasEditing
          ? "Order updated successfully!"
          : "Order added successfully!"
      );
      fetchOrders();
      resetForm();
      if (wasEditing) setTab("orders");
    } else {
      alert(data.message || "Something went wrong");
    }
  }

  function handleEdit(order) {
    setEditingOrderId(order.id);
    setBuyerName(order.buyer_name);
    setSelectedUnit(String(order.unit_id));
    setQuantity400(Number(order.quantity_400));
    setQuantity800(Number(order.quantity_800));
    setPaid(Number(order.paid) === 1);
    setTab("add");
  }

  useEffect(() => {
    async function loadData() {
      const unitResponse = await fetch("/api/units");
      setUnits(await unitResponse.json());

      const sizeResponse = await fetch("/api/size");
      setCakeSizes(await sizeResponse.json());
    }

     // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchOrders();
    loadData();
  }, []);
  async function handleMarkPaid(order) {
  const response = await fetch("/api/orders", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: order.id,
      buyerName: order.buyer_name,
      unitId: Number(order.unit_id),
      quantity400: Number(order.quantity_400),
      quantity800: Number(order.quantity_800),
      paid: true,
    }),
  });

  if (response.ok) {
    setNotice(`${order.buyer_name}'s order was marked paid 💰`);
    fetchOrders();
  } else {
    alert("Could not mark as paid");
  }
}

  async function handleDelete(order) {
    if (!confirm(`Delete ${order.buyer_name}'s order? This cannot be undone.`)) return;

    const response = await fetch(`/api/orders?id=${order.id}`, { method: "DELETE" });

    if (response.ok) {
    setNotice(`${order.buyer_name}'s order was deleted 🗑️`);

      fetchOrders();
    } else {
      alert("Could not delete order");
    }
  }
  return (
    <main className="min-h-screen bg-[#f5f7f4] text-[#26352c] pb-24">
   <header className="bg-[#174b35] text-white py-6 rounded-b-3xl shadow-lg border-b-4 border-[#d4ad55]">
  <div className="max-w-6xl mx-auto px-4 flex items-center justify-between gap-4">
    {/* Left: heading */}
    <div className="min-w-0">
      <p className="text-[#d4ad55] text-xs sm:text-sm font-semibold tracking-widest uppercase">
        Christmas Celebration 2026
      </p>
      <h1 className="text-2xl font-bold mt-1 leading-tight">
        Christmas Cake Distribution 🎄
      </h1>
      <p className="text-green-100 text-sm mt-1">
        Spreading joy, love and sweetness this Christmas.
      </p>
      
      <NotificationBell />
<button
  onClick={async () => {
    await authClient.signOut();
    window.location.assign("/login");
  }}
  className="ml-4 text-sm underline"
>
  Log out
</button>

    </div>

    {/* Right: logo + parish name */}
    <div className="flex flex-col items-center text-center shrink-0 w-32 pl-4 border-l border-white/20">
      <Image
        src="/logo.png.jpeg"
        alt="Mother Teresa Parish logo"
        width={80}
        height={80}
        className="h-20 w-20 rounded-full bg-white p-1 ring-2 ring-[#d4ad55] object-contain"
        priority
      />
      <p className="mt-2 text-xs font-bold tracking-wide uppercase leading-tight">
        Mother Teresa Parish
      </p>
    </div>
  </div>
</header>

      <div className="max-w-6xlmx-auto px-4 py-6">
        {tab === "add" && (
          <AddOrder
            units={units}
            selectedUnit={selectedUnit}
            setSelectedUnit={setSelectedUnit}
            buyerName={buyerName}
            setBuyerName={setBuyerName}
            quantity400={quantity400}
            setQuantity400={setQuantity400}
            quantity800={quantity800}
            setQuantity800={setQuantity800}
            paid={paid}
            setPaid={setPaid}
            totalAmount={totalAmount}
            cake400={cake400}
            cake800={cake800}
            handleSubmit={handleSubmit}
            editingOrderId={editingOrderId}
            onCancel={resetForm}
            
          />
        )}
{tab === "orders" && (
  <OrdersList
    filteredOrders={filteredOrders}
    units={units}
    unitFilter={unitFilter}
    setUnitFilter={setUnitFilter}
    searchTerm={searchTerm}
    setSearchTerm={setSearchTerm}
    paymentFilter={paymentFilter}
    setPaymentFilter={setPaymentFilter}
    onEdit={handleEdit}
    onMarkPaid={handleMarkPaid}
        onDelete={handleDelete}
  />
)}

       {tab === "summary" && (
  <Summary orders={orders} totalCakesSold={totalCakesSold} units={units} />
)}
      </div>

      <BottomNav tab={tab} setTab={setTab} />

{notice && (
  <div
    role="status"
    className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-max max-w-[90%] rounded-xl bg-[#174b35] text-white px-4 py-3 shadow-lg"
  >
    {notice}
  </div>
)}

    </main>
  );
}