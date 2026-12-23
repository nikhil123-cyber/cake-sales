const inputClass =
  "w-full mt-2 px-4 py-3 border border-gray-300 rounded-xl bg-white outline-none focus:ring-2 focus:ring-[#174b35] transition";

export default function AddOrder({
  units,
  selectedUnit,
  setSelectedUnit,
  buyerName,
  setBuyerName,
  quantity400,
  setQuantity400,
  quantity800,
  setQuantity800,
  paid,
  setPaid,
  totalAmount,
  cake400,
  cake800,
  handleSubmit,
  editingOrderId,
  onCancel,
}) {
  return (
    
   <section className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
      <h2 className="text-2xl font-bold text-[#174b35] mb-6">
        {editingOrderId ? "Edit Order ✏️" : "Record Cake Purchases 🎂"}
      </h2>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
      <div >
        <label htmlFor="buyerName" className="block text-sm font-semibold text-gray-700">
          Buyer Name
        </label>
        <input
          type="text"
          id="buyerName"
          placeholder="Enter buyer's name"
          value={buyerName}
          onChange={(e) => setBuyerName(e.target.value)}
          className={inputClass}
        />
      </div>

      <div >
        <label htmlFor="unit" className="block text-sm font-semibold text-gray-700">
          Select Unit
        </label>
        <select
          id="unit"
          value={selectedUnit}
          onChange={(e) => setSelectedUnit(e.target.value)}
          className={inputClass}
        >
          <option value="">Choose a unit</option>
          {units.map((unit) => (
            <option key={unit.id} value={unit.id}>
              {unit.name}
            </option>
          ))}
        </select>
      </div>
      </div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
      <div>
        <label htmlFor="quantity400" className="block text-sm font-semibold text-gray-700">
          400 g Quantity
        </label>
        <input
          type="number"
          id="quantity400"
          min="0"
          value={quantity400}
          onChange={(e) => setQuantity400(Number(e.target.value))}
          className={inputClass}
        />
      </div>

      <div >
        <label htmlFor="quantity800" className="block text-sm font-semibold text-gray-700">
          800 g Quantity
        </label>
        <input
          type="number"
          id="quantity800"
          min="0"
          value={quantity800}
          onChange={(e) => setQuantity800(Number(e.target.value))}
          className={inputClass}
        />
      </div>
      </div>
      
      <div className="mt-6 p-5 bg-[#faf7f0] rounded-xl border border-[#e8dfc9]">
        <h3 className="text-lg font-bold text-[#174b35] mb-4">Price Summary</h3>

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

      <div className="mt-5">
        <label htmlFor="paid" className="block text-sm font-semibold text-gray-700">
          Payment Status
        </label>
        <select
          id="paid"
          value={paid ? "1" : "0"}
          onChange={(e) => setPaid(e.target.value === "1")}
          className={inputClass}
        >
          <option value="0">Unpaid</option>
          <option value="1">Paid</option>
        </select>
      </div>

      <button
        onClick={handleSubmit}
        className="w-full mt-6 bg-[#174b35] text-white font-semibold py-3 rounded-xl hover:bg-[#103b29] transition shadow-md"
      >
        {editingOrderId ? "Update Order" : "Save Order"}
      </button>

      {editingOrderId && (
        <button
          onClick={onCancel}
          className="w-full mt-3 border border-gray-300 text-gray-600 font-semibold py-3 rounded-xl hover:bg-gray-100 transition"
        >
          Cancel Edit
        </button>
      )}
    </section>
  );
}