import { useState } from "react";
import { User, Lock, CheckCircle } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import SectionHeader from "@/components/dashboard/SectionHeader";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

function Settings() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (!currentPassword || !newPassword || !confirmPassword) {
      setError("Please fill out all fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }
    setError("");
    setSaving(true);

    // Simulate password saving
    setTimeout(() => {
      setSaving(false);
      setSuccess(true);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setTimeout(() => setSuccess(false), 3000);
    }, 800);
  };

  return (
    <DashboardLayout>
      <SectionHeader
        title="Account Settings"
        subtitle="Manage your profile information, password preferences, and security options."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left mt-6">
        {/* Left: Profile Info */}
        <div className="bg-surface border border-border-custom rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-border-custom">
            <div className="w-9 h-9 rounded-lg bg-primary/5 text-primary border border-primary/10 flex items-center justify-center">
              <User size={18} />
            </div>
            <h3 className="text-base font-bold text-text-primary">
              Profile Information
            </h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">
                Full Name
              </label>
              <Input
                disabled
                type="text"
                value={user?.full_name || ""}
                className="bg-slate-50 cursor-not-allowed opacity-80"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">
                Email Address
              </label>
              <Input
                disabled
                type="email"
                value={user?.email || ""}
                className="bg-slate-50 cursor-not-allowed opacity-80"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">
                Platform Role
              </label>
              <Input
                disabled
                type="text"
                value={user?.role || ""}
                className="bg-slate-50 cursor-not-allowed opacity-80 capitalize"
              />
            </div>
          </div>
        </div>

        {/* Right: Change Password */}
        <div className="bg-surface border border-border-custom rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-border-custom">
            <div className="w-9 h-9 rounded-lg bg-primary/5 text-primary border border-primary/10 flex items-center justify-center">
              <Lock size={18} />
            </div>
            <h3 className="text-base font-bold text-text-primary">
              Update Password
            </h3>
          </div>

          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs font-semibold text-danger">
                {error}
              </div>
            )}
            {success && (
              <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-xs font-semibold text-emerald-700 flex items-center gap-1.5 animate-pulse">
                <CheckCircle size={14} /> Password updated successfully!
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">
                Current Password
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">
                New Password
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">
                Confirm New Password
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                disabled={saving}
                loading={saving}
                className="w-full flex items-center justify-center py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl shadow-md shadow-primary/10 hover:shadow-primary/20 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
              >
                Save Changes
              </Button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Settings;