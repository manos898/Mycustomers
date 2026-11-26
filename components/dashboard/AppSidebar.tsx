"use client";

import { useState } from "react";
import Link from "next/link";
import type { AppSidebarProps } from "@/app/types/sidebarMenu";
import Logo from "./Logo";

export function AppSidebar({ menu, homeHref }: AppSidebarProps) {
  const [openItems, setOpenItems] = useState<string[]>([]);

  function toggleDropdown(label: string) {
    setOpenItems((currentItems) =>
      currentItems.includes(label)
        ? currentItems.filter((item) => item !== label)
        : [...currentItems, label]
    );
  }

  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white px-4 py-5 lg:flex lg:flex-col">
       <Logo href={homeHref} />
      <nav className="flex flex-1 flex-col gap-1">
        {menu.map((item) => {
          if (item.children?.length) {
            const isOpen = openItems.includes(item.label);
            return (
              <div key={item.label} className="space-y-1">
                <div
                  onClick={() => toggleDropdown(item.label)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 cursor-pointer"
                >
                  <span>{item.label}</span>
                  <span
                    className={`text-xs transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    ▼
                  </span>
                </div>
                {isOpen && (
                  <div className="mt-1 space-y-1 pl-4">
                    {item.children.map((child) => {
                      if (!child.url) return null;
                      return (
                        <Link
                          key={child.url}
                          href={child.url}
                          className="block rounded-xl px-3 py-2 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-950"
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }
          if (!item.url) return null;
          return (
            <Link
              key={item.url}
              href={item.url}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}