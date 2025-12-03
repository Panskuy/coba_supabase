import Navbar from "@/components/Navbar";
import prisma from "@/lib/prisma";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

export default async function Home() {
  const genres = await prisma.genre.findMany({
    include: {
      audios: true,
    },
  });

  return (
    <div className="mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Navbar />
      <h1 className="text-5xl font-extrabold tracking-tight mb-10 text-gray-900">
        Music Genres
      </h1>

      <div className="space-y-14">
        {genres.map((genre) => (
          <section key={genre.id}>
            <Link
              href={`/genre/${encodeURIComponent(genre.id)}`}
              className="group flex items-center justify-between text-blue-600 hover:text-blue-800 transition-colors duration-300 font-semibold text-xl"
            >
              <h2 className="group-hover:underline">{genre.name}</h2>
              <ChevronRight
                size={22}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {genre.audios.slice(0, 8).map((audio) => {
                const videoId =
                  audio.url?.split("v=")[1]?.split("&")[0] || audio.url;
                const thumbnail = videoId
                  ? `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`
                  : "/default-thumbnail.jpg"; // fallback

                return (
                  <Link
                    href={`/play/${audio.id}?play=1`}
                    key={audio.id}
                    className="group flex flex-col bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300"
                  >
                    <div className="relative aspect-video w-full">
                      <img
                        src={thumbnail}
                        alt={audio.name}
                        className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>

                    <div className="p-4 flex flex-col">
                      <h3 className="font-semibold text-lg text-gray-900 truncate">
                        {audio.name}
                      </h3>
                      <p className="mt-1 text-sm text-gray-600 truncate">
                        {audio.producer || "Unknown Producer"}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
