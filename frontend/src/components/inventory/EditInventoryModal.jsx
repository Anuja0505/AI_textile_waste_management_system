import { useEffect, useState } from "react";
import InventoryForm from "./InventoryForm";

function EditInventoryModal({
  open,
  onClose,
  inventory,
  onSubmit,
}) {  const [formData, setFormData] = useState({
    batch_id: "",
    fabric_type: "",
    source: "",
    quantity: "",
    unit: "kg",
    color: "",
    condition: "",
    collection_date: "",
    location: "",
    status: "Pending",
  });
  useEffect(() => {
  if (inventory) {
    setFormData({
      batch_id: inventory.batch_id || "",
      fabric_type: inventory.fabric_type || "",
      source: inventory.source || "",
      quantity: inventory.quantity || "",
      unit: inventory.unit || "kg",
      color: inventory.color || "",
      condition: inventory.condition || "",
      collection_date: inventory.collection_date
        ? inventory.collection_date.substring(0, 10)
        : "",
      location: inventory.location || "",
      status: inventory.status || "Pending",
    });
  }
}, [inventory]);
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await onSubmit({
      ...formData,
      quantity: Number(formData.quantity),
      collection_date: new Date(
        formData.collection_date
      ).toISOString(),
    });

    setFormData({
      batch_id: "",
      fabric_type: "",
      source: "",
      quantity: "",
      unit: "kg",
      color: "",
      condition: "",
      collection_date: "",
      location: "",
      status: "Pending",
    });

    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-surface border border-border-custom rounded-2xl w-full max-w-2xl p-6 md:p-8 shadow-xl text-left">

        <h2 className="text-xl font-extrabold text-text-primary mb-6">
          Edit Inventory Item
        </h2>

        <InventoryForm
          formData={formData}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={onClose}
          submitText="Update Inventory"
        />

      </div>

    </div>
  );
}

export default EditInventoryModal;