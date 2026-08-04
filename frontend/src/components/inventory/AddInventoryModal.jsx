import { useState } from "react";
import InventoryForm from "./InventoryForm";

function AddInventoryModal({ open, onClose, onSubmit }) {
  const [formData, setFormData] = useState({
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
          Add Inventory Item
        </h2>

        <InventoryForm
          formData={formData}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={onClose}
          submitText="Add Inventory"
        />

      </div>

    </div>
  );
}

export default AddInventoryModal;