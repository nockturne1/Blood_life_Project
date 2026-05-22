export default function Sidebar({ active, setActive }) {
  const menu = ["dashboard", "donors", "requests"];

  return (
    <div className="w-64 h-screen bg-red-600 text-white p-4">
      <h1 className="text-2xl font-bold mb-6">🩸 Blood Admin</h1>

      {menu.map((item) => (
        <button
          key={item}
          onClick={() => setActive(item)}
          className={`block w-full text-left p-2 rounded mb-2 capitalize
          ${active === item ? "bg-red-800" : "hover:bg-red-700"}`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}