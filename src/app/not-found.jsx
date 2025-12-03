"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { use } from "react";

export default function NotFound() {
  const router = useRouter();
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-6">
      <h1 className="text-8xl font-extrabold tracking-widest">404</h1>

      <p className="mt-4 text-xl text-gray-700 max-w-md text-center">
        Halaman yang kamu cari tidak ditemukan. Mungkin sudah dipindahkan atau
        salah URL.
      </p>

      <div className="mt-8">
        <button
          onClick={() => router.back()}
          className="relative inline-flex items-center justify-center px-6 py-3 overflow-hidden font-medium transition rounded-xl group"
        >
          <span className="absolute inset-0 flex items-center bg-black justify-center w-full h-full duration-300 -translate-x-full -ml-1 group-hover:ml-0 text-white group-hover:translate-x-0">
            ➜
          </span>
          <span className="absolute flex items-center justify-center w-full h-full transition-all duration-300 transform group-hover:translate-x-full ">
            Kembali ke Beranda
          </span>
          <span className="invisible">Kembali ke Beranda</span>
        </button>
      </div>

      <div className="absolute bottom-10 text-gray-600 text-sm">
        © {new Date().getFullYear()} MusicApp
      </div>
    </div>
  );
}
