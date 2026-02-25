function Transaction({ transaction, i }) {
  const { type, amount, currency } = transaction;
  const rowColor = i % 2 === 0 ? "bg-indigo-100" : "bg-indigo-200";

  return (
    <tr className={rowColor}>
      <td className="border-2 border-white">{type}</td>
      <td className="border-2 border-white">{amount}</td>
      <td className="border-2 border-white">{currency}</td>
    </tr>
  );
}

export default Transaction;
