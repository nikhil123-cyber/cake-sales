export default function Summary({ orders, totalCakesSold }) {
  const total400 = orders.reduce(
    (total, order) => total + Number(order.quantity_400),
    0
  );
  const total800 = orders.reduce(
    (total, order) => total + Number(order.quantity_800),
    0
  );

  return (
    <section>
      <h2 className="text-2xl font-bold text-[#174b35] mb-6">
        Cake Sales Summary
      </h2>

      <div className="grid grid-cols-1 gap-5">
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
    </section>
  );
}