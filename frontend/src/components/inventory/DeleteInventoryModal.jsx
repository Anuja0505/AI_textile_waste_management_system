import Button from "@/components/ui/Button";

function DeleteInventoryModal({
  open,
  onClose,
  onConfirm,
  inventory,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">

      <div className="bg-surface border border-border-custom rounded-2xl p-6 md:p-8 w-full max-w-md shadow-xl text-left">

         <h2 className="text-xl font-extrabold text-text-primary mb-3">
          Delete Inventory Item
        </h2>

        <p className="mb-6 text-sm text-text-secondary">
          Are you sure you want to delete the batch <strong>{inventory?.batch_id}</strong>? This action cannot be undone.
        </p>

        <div className="flex justify-end gap-3 pt-4 border-t border-border-custom">

          <Button
            type="button"
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            type="button"
            variant="danger"
            onClick={onConfirm}
          >
            Delete Item
          </Button>

        </div>

      </div>

    </div>
  );
}

export default DeleteInventoryModal;
