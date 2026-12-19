export default function BottomNav({ tab, setTab }) {
  const items = [
    { id: "add", label: "Add order", icon: "➕" },
    { id: "orders", label: "Orders", icon: "📋" },
    { id: "summary", label: "Summary", icon: "📊" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex z-10">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => setTab(item.id)}
          className={`flex-1 py-3 text-sm font-semibold ${
            tab === item.id ? "text-[#174b35]" : "text-gray-400"
          }`}
        >
          <div className="text-lg">{item.icon}</div>
          {item.label}
        </button>
      ))}
    </nav>
  );
}