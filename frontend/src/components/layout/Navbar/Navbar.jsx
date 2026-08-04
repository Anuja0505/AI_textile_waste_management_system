import { useLocation } from "react-router-dom";
import { Bell, Search, Menu } from "lucide-react";

function Navbar({ onMenuClick }) {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));

  const getPageTitle = (pathname) => {
    const routeMap = {
      "/admin": "Admin Dashboard",
      "/manufacturer": "Manufacturer Dashboard",
      "/recycler": "Recycler Dashboard",
      "/manager": "Sustainability Manager Dashboard",
      "/users": "User Management",
      "/inventory": "Inventory Management",
      "/analytics": "Waste Analytics",
      "/reports": "Sustainability Reports",
      "/settings": "Settings",
      "/fabric-analysis": "AI Fabric Classification",
    };
    return routeMap[pathname] || "Dashboard";
  };

  return (
    <header
      className="
        h-20
        bg-surface
        border-b
        border-border-custom
        flex
        items-center
        justify-between
        px-4
        md:px-8
        sticky
        top-0
        z-30
      "
    >
      {/* Left Section */}
      <div className="flex items-center gap-3">
        {/* Hamburger Menu on Mobile */}
        <button
          onClick={onMenuClick}
          className="p-2 -ml-2 rounded-xl text-text-secondary hover:bg-slate-100 lg:hidden cursor-pointer"
          aria-label="Toggle Menu"
        >
          <Menu size={22} />
        </button>

        <div className="text-left">
          <h2 className="text-lg md:text-xl font-extrabold text-text-primary tracking-tight leading-none">
            {getPageTitle(location.pathname)}
          </h2>

          <p className="text-xs text-text-secondary mt-1 hidden sm:block">
            Welcome back, {user?.full_name}
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4 md:gap-6">
        {/* Search */}
        <div
          className="
            hidden
            md:flex
            items-center
            gap-2.5
            px-4
            py-2
            rounded-xl
            bg-slate-100/70
            border
            border-slate-200/50
            focus-within:bg-white
            focus-within:border-primary/50
            focus-within:ring-2
            focus-within:ring-primary/10
            transition-all
            duration-200
            w-60
          "
        >
          <Search size={16} className="text-text-secondary/70" />

          <input
            type="text"
            placeholder="Search..."
            className="
              bg-transparent
              outline-none
              text-sm
              text-text-primary
              placeholder:text-text-secondary/40
              w-full
            "
          />
        </div>

        {/* Notification */}
        <button
          className="
            p-2.5
            rounded-xl
            hover:bg-slate-100
            text-text-secondary
            border
            border-transparent
            hover:border-slate-200/50
            transition-all
            relative
            cursor-pointer
          "
          aria-label="Notifications"
        >
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full ring-2 ring-white" />
          <Bell size={20} />
        </button>

        {/* User Card */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary font-bold flex items-center justify-center border border-primary/20 capitalize shadow-sm">
            {user?.full_name ? user.full_name.charAt(0) : "U"}
          </div>

          <div className="text-right hidden sm:block">
            <h3 className="font-semibold text-sm text-text-primary leading-tight">
              {user?.full_name}
            </h3>

            <p className="text-xs text-text-secondary capitalize">
              {user?.role}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;