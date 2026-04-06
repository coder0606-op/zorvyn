import { transactionsData } from "../../data/mockData";
import TransactionItem from "./TransactionItem";

export default function TransactionList() {
  return (
    <div className="bg-zinc-900 p-6 rounded-xl mt-6 border border-zinc-800">
      <h2 className="mb-4 font-semibold">Transaction Ledger</h2>

      {transactionsData.map((t) => (
        <TransactionItem key={t.id} t={t} />
      ))}
    </div>
  );
}
