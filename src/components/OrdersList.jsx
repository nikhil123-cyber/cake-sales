export default function OrdersList({
  filteredOrders,
  units = [],         
  unitFilter = "",      
  setUnitFilter,  
  searchTerm,
  setSearchTerm,
  paymentFilter,
  setPaymentFilter,
  onEdit,
  onMarkPaid,
}) {
  return (
    <section>
      <h2 className="text-2xl font-bold text-[#174b35] mb-4">
        All Cake Orders 📋
      </h2>

      <input
        type="text"
        placeholder="Search by buyer name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white outline-none focus:ring-2 focus:ring-[#174b35] transition"
      />
      <select
  value={unitFilter}
  onChange={(e) => setUnitFilter(e.target.value)}
  className="w-full mt-3 px-4 py-3 text-base border border-gray-300 rounded-xl bg-white outline-none focus:ring-2 focus:ring-[#174b35] transition"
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
        className="w-full mt-3 mb-5 px-4 py-3 border border-gray-300 rounded-xl bg-white outline-none focus:ring-2 focus:ring-[#174b35] transition"
      >
        <option value="all">All Orders</option>
        <option value="paid">Paid</option>
        <option value="unpaid">Unpaid</option>
      </select>

      {filteredOrders.length === 0 && (
        <p className="text-center text-gray-500 py-8">No orders found.</p>
      )}
      <a
  href={unitFilter ? `/api/bills?unit=${unitFilter}` : "/api/bills"}
  target="_blank"
  rel="noopener noreferrer"
  className="block text-center mb-4 py-3 bg-[#174b35] text-white font-semibold rounded-xl active:bg-[#103b29]"
>
  {unitFilter ? "Download this unit's bills (PDF)" : "Download all bills (PDF)"}
</a>

      {filteredOrders.map((order) => (
        <div
          key={order.id}
          className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-4"
        >
          <p className="text-lg font-bold text-[#174b35] mb-2">
            {order.buyer_name}
          </p>

          <p className="text-sm text-gray-600 mb-1">
            Unit:{" "}
            <span className="font-semibold text-gray-800">{order.unit_name}</span>
          </p>

          <p className="text-sm text-gray-600 mb-1">
            400 g:{" "}
            <span className="font-semibold text-gray-800">{order.quantity_400}</span>
            {"  "}· 800 g:{" "}
            <span className="font-semibold text-gray-800">{order.quantity_800}</span>
          </p>

          <p className="text-sm text-gray-600 mb-2">
            Amount: ₹
            {(
              order.quantity_400 * order.price_400_at_sale +
              order.quantity_800 * order.price_800_at_sale
            ).toFixed(2)}
          </p>

          <div className="flex items-center justify-between mt-3">
            <span
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                Number(order.paid) === 1
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {Number(order.paid) === 1 ? "Paid" : "Unpaid"}
            </span>

            {Number(order.paid) !== 1 && (
  <button
    onClick={() => onMarkPaid(order)}
    className="px-5 py-2 bg-[#174b35] text-white font-semibold rounded-lg active:bg-[#103b29]"
  >
    Mark paid
  </button>
)}

            <button
              onClick={() => onEdit(order)}
              className="px-5 py-2 bg-[#faf7f0] border border-[#e8dfc9] text-[#174b35] font-semibold rounded-lg hover:bg-[#f1e9d6] transition"
            >
              Edit
            </button>
            <a
  href={`/api/bill/${order.id}`}
  target="_blank"
  rel="noopener noreferrer"
  className="px-5 py-2 bg-[#faf7f0] border border-[#e8dfc9] text-[#174b35] font-semibold rounded-lg active:bg-[#f1e9d6]"
>
  Bill
</a>
          </div>
        </div>
      ))}
    </section>
  );
}