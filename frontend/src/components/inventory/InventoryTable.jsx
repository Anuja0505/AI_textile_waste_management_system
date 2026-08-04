import InventoryRow from "./InventoryRow";

function InventoryTable({
    inventory,
    onEdit,
    onDelete,
}) {
  return (
    <div className="bg-surface rounded-2xl border border-border-custom shadow-sm overflow-hidden text-left mt-6">

      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px]">

          <thead className="bg-slate-50 text-text-secondary text-xs uppercase tracking-wider font-semibold border-b border-border-custom">

            <tr>

              <th className="px-6 py-4 text-left font-bold">Batch ID</th>

              <th className="px-6 py-4 text-left font-bold">Fabric</th>

              <th className="px-6 py-4 text-left font-bold">Source</th>

              <th className="px-6 py-4 text-left font-bold">Quantity</th>

              <th className="px-6 py-4 text-left font-bold">Condition</th>

              <th className="px-6 py-4 text-left font-bold">Status</th>

              <th className="px-6 py-4 text-left font-bold">Actions</th>

            </tr>

          </thead>

          <tbody className="divide-y divide-border-custom text-sm text-text-primary">

            {inventory.map((item) => (
              <InventoryRow
                  key={item._id}
                  item={item}
                  onEdit={onEdit}
                  onDelete={onDelete}
              />
            ))}

          </tbody>

        </table>
      </div>

    </div>
  );
}

export default InventoryTable;