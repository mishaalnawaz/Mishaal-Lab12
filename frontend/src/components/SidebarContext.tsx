"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useState } from "react";
import Logo from "@/components/Logo";
import {
  CircleHelp,
  Grid2X2,
  History,
  LogOut,
  ScanSearch,
  Settings,
  UserRound,
  X,
} from "lucide-react";

// ==================== SIDEBAR OPEN/CLOSE (mobile) ====================

type SidebarContextType = {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
};

const SidebarContext = createContext<SidebarContextType>({
  menuOpen: false,
  setMenuOpen: () => {},
});

export function SidebarProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <SidebarContext.Provider value={{ menuOpen, setMenuOpen }}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  return useContext(SidebarContext);
}

// ==================== SIDEBAR NAVIGATION ====================

const navItems = [
  {
    icon: Grid2X2,
    label: "Dashboard",
    href: "/dashboard",
  },
  {
    icon: ScanSearch,
    label: "New Prediction",
    href: "/dashboard/new-prediction",
  },
  {
    icon: History,
    label: "History",
    href: "/dashboard/history",
  },
  {
    icon: UserRound,
    label: "Profile",
    href: "/dashboard/profile",
  },
  {
    icon: Settings,
    label: "Settings",
    href: "/dashboard/settings",
  },
];

// ==================== SIDEBAR ====================

export default function Sidebar() {
  const pathname = usePathname();
  const { menuOpen, setMenuOpen } = useSidebar();

  const onClose = () => setMenuOpen(false);

  // Check the active navigation item based on the current URL.
  const isActive = (href: string) =>
    href === "/dashboard"
      ? pathname === "/dashboard"
      : pathname === href || pathname.startsWith(`${href}/`);

  // ==================== LOGOUT ====================

  const [showLogoutPopup, setShowLogoutPopup] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");

    // Clear previous prediction data.
    sessionStorage.removeItem("selectedImage");
    sessionStorage.removeItem("latestPrediction");

    window.location.href = "/login";
  };

  return (
    <>
      {/* ==================== MOBILE OVERLAY ==================== */}

      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* ==================== SIDEBAR ==================== */}

      <aside
        className={`
          fixed left-0 top-0 z-50 flex h-full w-[260px] 
          flex-col bg-gradient-to-b from-[#06183D] via-[#0B2864] to-[#0A357A] 
          p-5 shadow-2xl transition-transform duration-300 
          lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:shrink-0 
          lg:border-r lg:border-white/10 
          ${menuOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* ==================== LOGO ==================== */}

        <div className="mb-10 flex items-center justify-between">
          <Link href="/dashboard">
            <Logo />
          </Link>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-white/70 lg:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* ==================== SIDEBAR NAVIGATION ==================== */}

        <nav className="flex flex-col gap-1.5">
          {navItems.map((item) => (
            <SidebarNavItem
              key={item.label}
              icon={<item.icon size={17} />}
              label={item.label}
              href={item.href}
              active={isActive(item.href)}
              onClick={onClose}
            />
          ))}
        </nav>

        <div className="mt-auto" />

        {/* ==================== HELP & LOGOUT ==================== */}

        <div className="mt-10 flex flex-col gap-2">
          <SidebarNavItem
            icon={<CircleHelp size={17} />}
            label="Help & Support"
            href="/dashboard/help-support"
            active={isActive("/dashboard/help-support")}
            onClick={onClose}
          />

          <button
            onClick={() => setShowLogoutPopup(true)}
            className="
              flex items-center gap-3 rounded-xl 
              px-3.5 py-2.5 text-left text-[13px] font-medium 
              text-blue-100/60 transition 
              hover:bg-white/[0.08] hover:text-white 
            "
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </aside>

      {/* ==================== LOGOUT CONFIRMATION POPUP ==================== */}

      {showLogoutPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 px-4 backdrop-blur-sm">
          <div className="w-full max-w-[400px] rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="font-heading text-[20px] font-bold text-[#0B1B59]">
              Are you sure?
            </h2>

            <p className="mt-2 font-body text-[14px] leading-6 text-gray-500">
              Are you sure you want to logout from your account?
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowLogoutPopup(false)}
                className="
                  rounded-xl border border-gray-200
                  px-5 py-2.5 font-body text-[13px] font-semibold
                  text-gray-600 transition
                  hover:bg-gray-50
                "
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="
                  rounded-xl bg-blue-600
                  px-5 py-2.5 font-body text-[13px] font-semibold
                  text-white shadow-md shadow-blue-200
                  transition
                  hover:bg-blue-700
                "
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ==================== SIDEBAR NAV ITEM ====================

function SidebarNavItem({
  icon,
  label,
  href,
  active = false,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  href: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`
        flex items-center gap-3 rounded-xl 
        px-3.5 py-2.5 text-left text-[13px] font-medium transition 
        ${
          active
            ? "bg-[#1E57C9] text-white shadow-lg shadow-blue-950/20"
            : "text-blue-100/60 hover:bg-white/[0.08] hover:text-white"
        }
      `}
    >
      {icon}
      {label}
    </Link>
  );
}