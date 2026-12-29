"use client";

import DataTable from "datatables.net-react";
import DT from "datatables.net-dt";
import "datatables.net-dt/css";
import "datatables.net-buttons-dt";
import "datatables.net-buttons/js/buttons.html5.mjs";
import "datatables.net-buttons-dt/css";
import JSZip from "jszip";
import "datatables.net-fixedcolumns-dt";
import "datatables.net-fixedcolumns-dt/css";

// eslint-disable-next-line react-hooks/rules-of-hooks
DataTable.use(DT);
DT.Buttons.jszip(JSZip);

const columns = [
  { title: "Buyer", data: "buyer_name", render: DT.render.text() },
  { title: "Unit", data: "unit_name", render: DT.render.text() },
  { title: "400 g", data: "quantity_400", render: DT.render.text() },
  { title: "800 g", data: "quantity_800", render: DT.render.text() },
  { title: "Paid", data: "paid", render: (data) => (Number(data) === 1 ? "✅" : "❌") },
    {
    title: "Amount",
    data: null,
    render: (data, type, order) => {
      const amount =
        order.quantity_400 * order.price_400_at_sale +
        order.quantity_800 * order.price_800_at_sale;
      return type === "display" ? `₹${amount.toFixed(0)}` : amount;
    },
  },
    { title: "Actions", data: null, name: "actions", orderable: false, defaultContent: "" },
      { title: "Bill", data: null, name: "bill", orderable: false, defaultContent: "" },
];
const options = {
    
  lengthChange: false,
  pageLength: 25,
  order: [],          
  createdRow: (row, order) => {
  if (Number(order.paid) !== 1) row.style.background = "#fef2f2";

  
},

  layout: {
    topStart: {
      buttons: [
        {
          extend: "excelHtml5",
          text: "Download Excel",
          title: "Christmas Cake Orders 2026",
          exportOptions: {
            columns: [0, 1, 2, 3, 4, 5],
            orthogonal: "export",
          },
        },
      ],
    },
  },
  scrollX: true,            
fixedColumns: { start: 1 },

};

export default function OrdersList({
  filteredOrders,
  units  ,        
  unitFilter ,      
  setUnitFilter,  
  searchTerm,
  setSearchTerm,
  paymentFilter,
  setPaymentFilter,
  onEdit,
  onMarkPaid,
  onDelete
}) {
      const slots = {
    actions: (data, order) => (
      <div className="flex flex-col gap-1 text-center">
        {Number(order.paid) !== 1 && (
          <button onClick={() => onMarkPaid(order)} className="px-2 py-1 rounded-lg bg-[#174b35] text-white whitespace-nowrap">
            Mark paid
          </button>
        )}
        <button onClick={() => onEdit(order)} className="px-2 py-1 rounded-lg border">
          Edit
        </button>
        <button onClick={() => onDelete(order)} className=" px-2 py-1 rounded-lg border border-red-300 text-red-700">
       🗑️ Delete
       </button>
      </div>
    ),
    bill: (data, order) => (
      <a href={`/api/bill/${order.id}`} target="_blank" rel="noopener noreferrer" className="inline-block px-2 py-1 rounded-lg border">
        Bill
      </a>
    ),
  };
  return (
    <section>
      <h2 className="text-2xl font-bold text-[#174b35] mb-4">
        All Cake Orders 📋
      </h2>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
      <select
  value={unitFilter}
  onChange={(e) => setUnitFilter(e.target.value)}
  className="w-full  px-4 py-3 text-base border border-gray-300 rounded-xl bg-white outline-none focus:ring-2 focus:ring-[#174b35] transition"
>
  <option value="">All units</option>
  {units.map((unit) => (
    <option key={unit.id} value={unit.id}>
      {unit.name}
    </option>
  ))}
</select>

      <select
        value={paymentFilter}
        onChange={(e) => setPaymentFilter(e.target.value)}
        className="w-full  px-4 py-3 border border-gray-300 rounded-xl bg-white outline-none focus:ring-2 focus:ring-[#174b35] transition"
      >
        <option value="all">All Orders</option>
        <option value="paid">Paid</option>
        <option value="unpaid">Unpaid</option>
      </select>
      </div>

      
      <a
  href={unitFilter ? `/api/bills?unit=${unitFilter}` : "/api/bills"}
  target="_blank"
  rel="noopener noreferrer"
  className="block text-center mb-4 py-3 bg-[#174b35] text-white font-semibold rounded-xl active:bg-[#103b29]"
>
  {unitFilter ? "Download this unit's bills (PDF)" : "Download all bills (PDF)"}
</a>
      <div className="bg-white text-black rounded-xl p-2 text-sm">
        <DataTable data={filteredOrders} columns={columns}  slots={slots} options={options} className="cell-border stripe "/>
      </div>
    
    </section>
  );
}