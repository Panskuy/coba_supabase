import Link from "next/link";
import React from "react";
import { SigninButtons, SignoutButtons } from "./Buttons";
import { auth } from "@/lib/auth";

export default async function Navbar() {
  const navList = [
    { name: "Home", href: "/" },
    { name: "Upload", href: "/upload" },
    { name: "Genres", href: "/genre" },
    { name: "Popular", href: "/popular" },
    { name: "New Release", href: "/new" },
  ];

  const user = await auth();

  return (
    <header className="fixed top-0 left-0 w-full bg-black backdrop-blur-md text-white py-3 z-50 border-b border-white/10">
      <nav className="w-full max-w-7xl mx-auto flex items-center justify-between px-4">
        {/* Logo */}
        <h1 className="font-bold text-xl tracking-wide">🎧 BeatSound</h1>

        {/* Navigation */}
        <ul className="flex items-center gap-5">
          {navList.map((nav) => (
            <li key={nav.href}>
              <Link
                href={nav.href}
                className="px-3 py-1 rounded-md text-sm font-medium text-gray-300
                hover:bg-white/10 hover:text-white transition-all duration-200"
              >
                {nav.name}
              </Link>
            </li>
          ))}

          {user && (
            <Link
              href={"/request"}
              className="px-3 py-1 rounded-md text-sm font-medium text-gray-300
                hover:bg-white/10 hover:text-white transition-all duration-200"
            >
              Request
            </Link>
          )}

          {user && user.user.role === "admin" ? (
            <div>
              <Link
                href={"/admin"}
                className="px-3 py-1 rounded-md text-sm font-medium text-gray-300
                hover:bg-white/10 hover:text-white transition-all duration-200"
              >
                Admin
              </Link>
            </div>
          ) : null}
          {user ? (
            <li>
              <SignoutButtons />
            </li>
          ) : (
            <SigninButtons />
          )}
        </ul>
      </nav>
    </header>
  );
}
