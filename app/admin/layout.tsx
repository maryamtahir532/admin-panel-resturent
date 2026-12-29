"use client";

import { ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3, Bell, BookOpen, Crown, CreditCard, LayoutDashboard, LogOut,
  Menu, Settings, ShoppingCart, Ticket, Truck, UserCog, Users,
} from "lucide-react";

const links = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { name: "Menu", href: "/admin/menu", icon: BookOpen },
  { name: "Customers", href: "/admin/customers", icon: Users },
  { name: "Coupons", href: "/admin/coupons", icon: Ticket },
  { name: "Delivery", href: "/admin/delivery", icon: Truck },
  { name: "Payments", href: "/admin/payments", icon: CreditCard },
  { name: "Reports", href: "/admin/reports", icon: BarChart3 },
  { name: "Settings", href: "/admin/settings", icon: Settings },
  { name: "Staff", href: "/admin/staff", icon: UserCog },
];

const menuLinks = [
  { name: "Categories", href: "/admin/menu/categories" },
  { name: "Products", href: "/admin/menu" },
  { name: "Add-ons", href: "/admin/menu/addons" },
  { name: "Availability", href: "/admin/menu/availability" },
  { name: "Food Details", href: "/admin/menu/details" },
  { name: "Featured", href: "/admin/menu/featured" },
];

const item = "flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("rb-auth") === "true") setReady(true);
    else router.replace("/login");
  }, [router]);

  const logout = () => {
    sessionStorage.removeItem("rb-auth");
    router.replace("/login");
  };

  const toggleSidebar = () => {
    if (window.innerWidth >= 1024) setCollapsed(!collapsed);
    else setOpen(!open);
  };

  if (!ready) return null;

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900">
      {open && (
        <div onClick={() => setOpen(false)} className="fixed inset-0 z-20 bg-black/50 lg:hidden" />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-30 w-56 overflow-y-auto bg-[#121212] p-3 text-white transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        } ${collapsed ? "lg:hidden" : ""}`}
      >
        <div className="flex flex-col items-center py-4">
          <Crown className="h-9 w-9 text-[#F2B832]" />
          <p className="font-serif text-xl font-bold">Royal Bites</p>
          <p className="text-xs text-[#F2B832]">Admin Panel</p>
        </div>

        <nav className="space-y-1">
          {links.map(({ name, href, icon: Icon }) => (
            <div key={href}>
            <Link
              href={href}
              onClick={() => setOpen(false)}
              className={`${item} ${
                pathname === href || (name === "Menu" && pathname.startsWith(href)) ? "bg-[#F2B832] text-gray-900" : "hover:bg-white/10"
              }`}
            >
              <Icon className="h-4 w-4" />
              {name}
            </Link>
              {name === "Menu" &&
                menuLinks.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    onClick={() => setOpen(false)}
                    className={`block py-1.5 pl-11 text-xs ${
                      pathname === sub.href ? "font-bold text-[#F2B832]" : "text-gray-300 hover:text-white"
                    }`}
                  >
                    {sub.name}
                  </Link>
                ))}
            </div>
          ))}
          <button onClick={logout} className={`${item} hover:bg-white/10`}>
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </nav>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b border-gray-100 bg-white px-5 py-3">
          <button aria-label="Toggle sidebar" onClick={toggleSidebar}>
            <Menu className="h-6 w-6" />
          </button>
          <div className="flex items-center gap-5">
            <Link href="/admin/notifications" aria-label="Notifications" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-red-500" />
            </Link>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#121212] text-sm font-bold text-[#F2B832]">
                A
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold">Admin</p>
                <p className="text-xs text-gray-500">Super Admin</p>
              </div>
            </div>
          </div>
        </header>
        <main className="p-5">{children}</main>
      </div>
    </div>
  );
}