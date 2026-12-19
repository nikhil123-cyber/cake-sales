"use client";

import { useEffect, useState } from "react";
import BottomNav from "../components/BottomNav";
import AddOrder from "../components/AddOrder";
import OrdersList from "../components/OrdersList";
import Summary from "../components/Summary";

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
    const data = await response.json();
    setOrders(data);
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
      alert(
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

    fetchOrders();
    loadData();
  }, []);

  return (
    <main className="min-h-screen bg-[#f5f7f4] text-[#26352c] pb-24">
      <header className="bg-[#174b35] text-white px-6 py-8 rounded-b-2xl shadow-lg">
        <div className="max-w-xl mx-auto">
          <p className="text-[#d4ad55] text-sm font-semibold tracking-widest uppercase">
            Christmas Celebration 2026
          </p>
          <h1 className="text-3xl font-bold mt-2">Christmas Cake Sale 🎄☃️</h1>
          <p className="text-green-100 mt-2">
            Spreading joy, love and sweetness this Christmas.
          </p>
        </div>
      </header>

      <div className="max-w-xl mx-auto px-4 py-6">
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
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            paymentFilter={paymentFilter}
            setPaymentFilter={setPaymentFilter}
            onEdit={handleEdit}
          />
        )}

       {tab === "summary" && (
  <Summary orders={orders} totalCakesSold={totalCakesSold} units={units} />
)}
      </div>

      <BottomNav tab={tab} setTab={setTab} />
    </main>
  );
}