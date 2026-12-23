
function orderAmount(order) {
  return (
    Number(order.quantity_400) * Number(order.price_400_at_sale) +
    Number(order.quantity_800) * Number(order.price_800_at_sale)
  );
}
export default function Summary({ orders, totalCakesSold,units  }) {
  const total400 = orders.reduce(
    (total, order) => total + Number(order.quantity_400),
    0
  );
  const total800 = orders.reduce(
    (total, order) => total + Number(order.quantity_800),
    0
  );

  const totalAmount = orders.reduce((t, o) => t + orderAmount(o), 0);
const paidAmount = orders
  .filter((o) => Number(o.paid) === 1)
  .reduce((t, o) => t + orderAmount(o), 0);
const pendingAmount = totalAmount - paidAmount;

const perUnit = units.map((unit) => {
  const unitOrders = orders.filter(
    (o) => Number(o.unit_id) === Number(unit.id)
  );
  const amount = unitOrders.reduce((t, o) => t + orderAmount(o), 0);
  const paid = unitOrders
    .filter((o) => Number(o.paid) === 1)
    .reduce((t, o) => t + orderAmount(o), 0);

  return {
    id: unit.id,
    name: unit.name,
    q400: unitOrders.reduce((t, o) => t + Number(o.quantity_400), 0),
    q800: unitOrders.reduce((t, o) => t + Number(o.quantity_800), 0),
    amount,
    pending: amount - paid,
  };
});

  return (
    <section>
      <h2 className="text-2xl font-bold text-[#174b35] mb-6">
        Cake Sales Summary
      </h2>

      <div className="grid grid-cols-3 gap-3 mb-5">
  <div className="bg-white p-4 rounded-2xl shadow-md border-l-4 border-[#d4ad55]">
    <p className="text-gray-500 text-xs">Total</p>
    <h3 className="text-lg font-bold mt-1">₹{totalAmount.toFixed(0)}</h3>
  </div>
  <div className="bg-white p-4 rounded-2xl shadow-md border-l-4 border-[#174b35]">
    <p className="text-gray-500 text-xs">Paid</p>
    <h3 className="text-lg font-bold mt-1">₹{paidAmount.toFixed(0)}</h3>
  </div>
  <div className="bg-white p-4 rounded-2xl shadow-md border-l-4 border-[#a32332]">
    <p className="text-gray-500 text-xs">Pending</p>
    <h3 className="text-lg font-bold mt-1">₹{pendingAmount.toFixed(0)}</h3>
  </div>
</div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-[#a32332]">
          <p className="text-gray-500 text-sm">400 g Cakes Sold</p>
          <h3 className="text-3xl font-bold text-[#a32332] mt-2">{total400}</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-[#174b35]">
          <p className="text-gray-500 text-sm">800 g Cakes Sold</p>
          <h3 className="text-3xl font-bold text-[#174b35] mt-2">{total800}</h3>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-[#d4ad55]">
          <p className="text-gray-500 text-sm">Total Cakes Sold</p>
          <h3 className="text-3xl font-bold text-[#d4ad55] mt-2">
            {totalCakesSold}
          </h3>
        </div>
      </div>
      <h3 className="text-lg font-bold text-[#174b35] mt-8 mb-3">By unit</h3>

<div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-x-auto">
  <table className="w-full text-sm">
    <thead>
      <tr className="text-left text-gray-500 border-b border-gray-100">
        <th className="p-3">Unit</th>
        <th className="p-3 text-right">400 g</th>
        <th className="p-3 text-right">800 g</th>
        <th className="p-3 text-right">Amount</th>
        <th className="p-3 text-right">Pending</th>
      </tr>
    </thead>
    <tbody>
      {perUnit.map((row) => (
        <tr key={row.id} className="border-b border-gray-50 last:border-0">
          <td className="p-3 font-semibold text-[#174b35]">{row.name}</td>
          <td className="p-3 text-right">{row.q400}</td>
          <td className="p-3 text-right">{row.q800}</td>
          <td className="p-3 text-right">₹{row.amount.toFixed(0)}</td>
          <td className="p-3 text-right text-[#a32332]">
            ₹{row.pending.toFixed(0)}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
    </section>
  );
}