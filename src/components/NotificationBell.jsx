"use client";
import { useEffect, useState } from "react";


export default function NotificationBell() {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [seenId, setSeenId] = useState(0);

  useEffect(() => {
  

    async function load() {
      const res = await fetch("/api/notifications", { cache: "no-store" });
      if (res.ok) setItems(await res.json());
      setSeenId(Number(localStorage.getItem("seenId") || 0));
    }

    load();
    const timer = setInterval(load, 10000);
    return () => clearInterval(timer);
  }, []);

  const unread = items.filter((n) => n.id > seenId).length;

  function toggle() {
    setOpen(!open);
    if (!open && items.length) {
      setSeenId(items[0].id);
      localStorage.setItem("seenId", items[0].id);
    }
  }

  return (
    <div className="relative inline-block mt-3">
      <button onClick={toggle} aria-label="Notifications" className="text-2xl">
        🔔
        {unread > 0 && (
          <span className="ml-1 rounded-full bg-red-600 px-2 text-xs text-white">{unread}</span>
        )}
      </button>

      {open && (
        <ul className="absolute left-0 z-50 mt-2 w-64 max-h-80 overflow-y-auto rounded-xl bg-white text-[#26352c] shadow-lg">
          {items.length === 0 && <li className="p-3">No notifications yet</li>}
          {items.map((n) => (
            <li key={n.id} className="border-b p-3 text-sm">{n.message}</li>
          ))}
        </ul>
      )}
    </div>
  );
}