import React, { useState, useEffect } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import {
  IoGridOutline,
  IoLeafOutline,
  IoReceiptOutline,
  IoMailOutline,
  IoLogOutOutline,
  IoStorefrontOutline,
  IoMenuOutline,
  IoClose,
} from "react-icons/io5";
import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";

const AdminLayout = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const { messages } = useStore();
  const navigate = useNavigate();

  const unreadCount = messages.filter((m) => !m.read).length;

  useEffect(() => {
    if (!sidebarOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [sidebarOpen]);

  const navItems = [
    { id: "overview", label: "Overview", icon: IoGridOutline },
    { id: "products", label: "Products & Categories", icon: IoLeafOutline },
    { id: "orders", label: "Orders", icon: IoReceiptOutline },
    {
      id: "messages",
      label: "Messages",
      icon: IoMailOutline,
      badge: unreadCount,
    },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#0d110d] text-white flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-[#131b11] border-r border-white/10 flex flex-col justify-between p-6 transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-white/10">
            <div>
              <h2 className="text-2xl font-bold tracking-wide text-white">
                Planto<span className="text-emerald-400">.</span>
              </h2>
              <p className="text-xs text-white/55 mt-0.5">Admin Panel</p>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-white/10 cursor-pointer"
            >
              <IoClose className="text-2xl" />
            </button>
          </div>

          <nav className="mt-6 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full min-h-[44px] flex items-center justify-between px-4 py-3 rounded-2xl text-left transition-colors cursor-pointer ${
                    active
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-medium"
                      : "text-white/75 hover:bg-white/5 hover:text-white border border-transparent"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="text-xl shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge > 0 && (
                    <span className="px-2 py-0.5 text-xs rounded-full bg-emerald-500 text-white font-semibold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-white/10 space-y-2">
          <div className="px-3 py-2 text-xs text-white/55 truncate">
            Signed in as <span className="text-white/85">{user?.email}</span>
          </div>
          <Link
            to="/"
            className="w-full min-h-[44px] flex items-center gap-3 px-4 py-2.5 rounded-2xl text-white/75 hover:bg-white/5 hover:text-white transition-colors"
          >
            <IoStorefrontOutline className="text-xl" />
            <span>Back to Storefront</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full min-h-[44px] flex items-center gap-3 px-4 py-2.5 rounded-2xl text-red-300 hover:bg-red-500/10 transition-colors cursor-pointer"
          >
            <IoLogOutOutline className="text-xl" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="border-b border-white/10 bg-[#131b11]/70 backdrop-blur-md px-5 sm:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-white/15 hover:bg-white/10 cursor-pointer"
            >
              <IoMenuOutline className="text-2xl" />
            </button>
            <h1 className="text-xl sm:text-2xl font-semibold capitalize">
              {activeTab === "products" ? "Products & Categories" : activeTab}
            </h1>
          </div>
          <Link
            to="/"
            className="text-sm border border-white/25 px-4 py-2 rounded-xl hover:bg-white/10 transition-colors"
          >
            View Store
          </Link>
        </header>

        <main className="flex-1 p-5 sm:p-8 overflow-y-auto">
          <Outlet context={{ activeTab, setActiveTab }} />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
