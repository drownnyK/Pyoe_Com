"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, BookOpen, Camera, Home, Settings, Users } from "lucide-react";

const navItems = [
  { path: "/", icon: Home, label: "ပင်မ", labelEn: "Home" },
  { path: "/paddy", icon: BookOpen, label: "လမ်းညွှန်", labelEn: "Guide" },
  { path: "/scanner", icon: Camera, label: "စကင်န်", labelEn: "Scan" },
  { path: "/community", icon: Users, label: "လူမှု", labelEn: "Community" },
  { path: "/settings", icon: Settings, label: "ဆက်တင်", labelEn: "Settings" },
] as const;

export function MainShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isGuide = pathname.startsWith("/paddy/guide");

  return (
    <div className="flex flex-col h-screen bg-[#f0fdf4]">
      <main className="flex-1 overflow-y-auto pb-20">{children}</main>

      {!isGuide && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
          <div className="flex justify-around items-center h-20 max-w-md mx-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.path === "/"
                  ? pathname === "/"
                  : pathname === item.path || pathname.startsWith(`${item.path}/`);

              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex flex-col items-center justify-center flex-1 h-full min-w-[44px] transition-colors ${
                    isActive
                      ? "text-[#16a34a]"
                      : "text-gray-500 hover:text-[#16a34a]"
                  }`}
                >
                  <Icon className="w-6 h-6 mb-1" />
                  <span className="text-xs">{item.label}</span>
                  <span className="text-[10px] text-gray-400">{item.labelEn}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}

      {isGuide && (
        <Link
          href="/paddy"
          className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-[#16a34a] text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 min-h-[44px] z-50"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>နောက်သို့ (Back)</span>
        </Link>
      )}
    </div>
  );
}
