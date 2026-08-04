function InventoryRow({ item, onEdit, onDelete }) {
  return (
    <tr className="hover:bg-slate-50/50 transition-colors">

      <td className="px-6 py-4 font-semibold">{item.batch_id}</td>

      <td className="px-6 py-4 font-medium">{item.fabric_type}</td>

      <td className="px-6 py-4 text-text-secondary">{item.source}</td>

      <td className="px-6 py-4 font-semibold">
        {item.quantity} {item.unit}
      </td>

      <td className="px-6 py-4 capitalize text-text-secondary">{item.condition}</td>

      <td className="px-6 py-4">
        {item.status === "Collected" ? (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/50">
            Collected
          </span>
        ) : item.status === "Processed" ? (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-50 text-sky-700 border border-sky-200/50">
            Processed
          </span>
        ) : (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200/30">
            Pending
          </span>
        )}
      </td>

      <td className="px-6 py-4">

        <button
          onClick={() => onEdit(item)}
          className="text-xs font-bold text-primary hover:text-primary-dark mr-4 transition-colors cursor-pointer"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(item)}
          className="text-xs font-bold text-danger hover:text-red-700 transition-colors cursor-pointer"
        >
          Delete
        </button>

      </td>

    </tr>
  );
}

export default InventoryRow;