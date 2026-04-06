export default function Sidebar() {
  return (
    <div className="w-16 bg-zinc-900 h-screen flex flex-col items-center py-4 gap-6">
      <div className="w-10 h-10 bg-white rounded-lg"></div>

      <div className="flex flex-col gap-6 text-gray-400 text-xl">
        <span>🏠</span>
        <span>📊</span>
        <span>💳</span>
        <span>⚙️</span>
      </div>
    </div>
  );
}
