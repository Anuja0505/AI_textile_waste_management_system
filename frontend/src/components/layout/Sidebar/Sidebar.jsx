import { LogOut, CircleUserRound, X } from "lucide-react";

import { SidebarItem } from "@/components/layout/Sidebar";
import { useNavigate } from "react-router-dom";
import { sidebarMenus } from "@/data/sidebarMenus";

function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const menuItems = sidebarMenus[user?.role] || [];

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return (
    <aside
      className={`
        fixed
        left-0
        top-0
        w-64
        h-screen
        flex
        flex-col
        border-r
        border-border-custom
        bg-surface
        z-50
        transition-transform
        duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
    >
      {/* Mobile Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-xl text-text-secondary hover:bg-slate-100 lg:hidden cursor-pointer"
        aria-label="Close menu"
      >
        <X size={18} />
      </button>

      {/* Logo */}
      <div className="border-b border-border-custom px-6 py-6 flex flex-col items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            AI Textile
          </h1>

          <p className="text-xs font-semibold text-text-secondary mt-1 tracking-wider uppercase">
            Waste Intelligence
          </p>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => (
          <SidebarItem
            key={item.path}
            icon={item.icon}
            label={item.label}
            to={item.path}
            onClick={onClose} // Auto close mobile menu when link is clicked
          />
        ))}
      </nav>

      {/* Bottom Profile & Logout */}
      <div className="border-t border-border-custom p-4 bg-slate-50/50">
        {/* User Profile */}
        <div className="flex items-center gap-3 mb-4 p-2 rounded-xl bg-white border border-slate-100 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary font-bold flex items-center justify-center border border-primary/20 capitalize">
            {user?.full_name ? user.full_name.charAt(0) : "U"}
          </div>

          <div className="text-left overflow-hidden">
            <h3 className="text-sm font-semibold text-text-primary truncate">
              {user?.full_name}
            </h3>

            <p className="text-xs text-text-secondary capitalize truncate">
              {user?.role}
            </p>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="
            flex
            items-center
            gap-3
            w-full
            px-4
            py-3
            rounded-xl
            text-text-secondary
            hover:bg-red-50
            hover:text-red-600
            transition-all
            duration-200
            font-medium
            text-sm
            cursor-pointer
          "
        >
          <LogOut size={18} />

          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;