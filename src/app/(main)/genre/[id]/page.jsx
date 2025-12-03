import prisma from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import React from "react";
import Image from "next/image";

export default async function Page({ params }) {
  const { id } = params;

  // Ambil genre beserta audionya
  const genre = await prisma.genre.findUnique({
    where: { id: id },
    include: { audios: true },
  });

  if (!genre) {
    return (
      <div className="p-10 text-center text-lg">
        Genre with ID <span className="font-bold">{id}</span> not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 px-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-black transition"
        >
          <ArrowLeft size={18} /> Back
        </Link>

        <h1 className="font-bold text-2xl uppercase tracking-wide">
          {genre.name}
        </h1>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {genre.audios.map((audio) => {
          // Parsing videoId dari url, fallback ke url sendiri jika tidak ketemu
          const videoId = audio.url
            ? audio.url.split("v=")[1]?.split("&")[0] || audio.url
            : null;
          const thumbnail = videoId
            ? `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`
            : "/default-thumbnail.jpg";

          return (
            <Link
              key={audio.id}
              href={`/play/${audio.id}`}
              className="group p-4 rounded-xl border border-gray-200 hover:border-black transition shadow-sm hover:shadow-lg"
            >
              <div className="aspect-video bg-gray-200 rounded-lg mb-3 overflow-hidden">
                <Image
                  height={400}
                  width={400}
                  src={thumbnail}
                  alt={audio.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition"
                  priority={false}
                />
              </div>

              <p className="font-semibold text-lg truncate">{audio.name}</p>
              <p className="text-sm text-gray-500 truncate">
                {audio.producer || "Unknown Producer"}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
