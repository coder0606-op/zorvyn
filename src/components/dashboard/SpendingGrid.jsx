export default function SpendingGrid() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-green-500 p-4 rounded-xl col-span-2">
        Entertainment $25.55
      </div>
      <div className="bg-green-400 p-4 rounded-xl">Rent $2400</div>
      <div className="bg-green-300 p-4 rounded-xl">Shopping $49.99</div>
    </div>
  );
}
