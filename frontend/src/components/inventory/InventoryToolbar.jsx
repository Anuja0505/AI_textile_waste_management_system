import Button from "@/components/ui/Button";

function InventoryToolbar({ onAdd }) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 text-left">

      <div className="flex flex-col sm:flex-row gap-3 flex-1">

        <input
          type="text"
          placeholder="Search Batch ID, Fabric..."
          className="flex-1 rounded-xl border border-border-custom bg-surface px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
        />

        <select className="rounded-xl border border-border-custom bg-surface text-text-primary px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm cursor-pointer">
          <option>All Fabrics</option>
          <option>Cotton</option>
          <option>Polyester</option>
          <option>Silk</option>
          <option>Denim</option>
        </select>

        <select className="rounded-xl border border-border-custom bg-surface text-text-primary px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm cursor-pointer">
          <option>All Status</option>
          <option>Pending</option>
          <option>Collected</option>
          <option>Processed</option>
        </select>

      </div>

      <Button onClick={onAdd} className="bg-gradient-to-r from-primary to-secondary text-white font-bold py-3 px-5 rounded-xl shadow-md shadow-primary/10 hover:shadow-primary/20 hover:scale-[1.01] active:scale-[0.99] transition-all">
        + Add Inventory
      </Button>

    </div>
  );
}

export default InventoryToolbar;