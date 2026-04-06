import Layout from "../components/layout/Layout";
import BalanceHeader from "../components/dashboard/BalanceHeader";
import ChartCard from "../components/dashboard/ChartCard";
import IncomeExpenseCard from "../components/dashboard/IncomeExpenseCard";
import SpendingGrid from "../components/dashboard/SpendingGrid";
import CardWidget from "../components/dashboard/CardWidget";
import TransactionList from "../components/transactions/TransactionList";

export default function Dashboard() {
  return (
    <Layout>
      <BalanceHeader />

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2">
          <ChartCard />
        </div>

        <div className="flex flex-col gap-4">
          <IncomeExpenseCard title="Income" amount="12108" positive />
          <IncomeExpenseCard title="Expense" amount="2639" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mt-6">
        <CardWidget />
        <SpendingGrid />
        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
          Exchange Widget
        </div>
      </div>

      <TransactionList />
    </Layout>
  );
}
