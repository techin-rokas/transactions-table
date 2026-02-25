import "./App.css";
import Transaction from "./assets/transactions";
import transactions from "./data/transactions.json";

function App() {
  return (
    <table className="table-auto border-collapse border border-gray-300 w-full">
      <thead>
        <tr className="bg-indigo-400 text-white">
          <th className="border-2 border-white px-2 py-1">Type</th>
          <th className="border-2 border-white px-2 py-1">Amount</th>
          <th className="border-2 border-white px-2 py-1">Currency</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((t, i) => (
          <Transaction key={t.id} transaction={t} index={i} />
        ))}
      </tbody>
    </table>
  );
}

export default App;
