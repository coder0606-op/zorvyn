export default function TransactionItem({ t }) {
  return (
    <div className="flex justify-between items-center py-3 border-b border-zinc-800">
      <div>
        <p className="font-medium">{t.name}</p>
        <p className="text-xs text-gray-400">{t.date}</p>
      </div>

      <p className={t.type === "income" ? "text-green-400" : "text-red-400"}>
        {t.type === "income" ? "+" : "-"}${t.amount}
      </p>
    </div>
  );
}
