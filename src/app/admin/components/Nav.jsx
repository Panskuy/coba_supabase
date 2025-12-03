"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminNav() {
  const pathname = usePathname();
  const NavListAdmin = [
    { name: "Requests", href: "/admin" },
    { name: "Users", href: "/admin/users" },
    { name: "Genres", href: "/admin/genres" },
    { name: "Audios", href: "/admin/audios" },
  ];

  return (
    <div className="flex gap-6 mb-4">
      {NavListAdmin.map((nav, index) => {
        const isActive = pathname === nav.href;

        return (
          <Link
            href={nav.href}
            key={index}
            className={`text-sm font-medium transition-colors ${
              isActive
                ? "text-blue-600 font-semibold"
                : "text-gray-700 hover:text-blue-500"
            }`}
          >
            {nav.name}
          </Link>
        );
      })}
    </div>
  );
}
