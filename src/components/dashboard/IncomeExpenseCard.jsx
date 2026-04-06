export default function IncomeExpenseCard({ title, amount, positive }) {
  return (
    <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
      <p className="text-gray-400 text-sm">{title}</p>
      <h2 className="text-2xl font-bold mt-2">${amount}</h2>

      <span className={positive ? "text-green-400" : "text-red-400"}>
        {positive ? "+5.2%" : "-12.4%"}
      </span>
    </div>
  );
}
