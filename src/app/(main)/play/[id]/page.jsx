import prisma from "@/lib/prisma";
import Link from "next/link";

export default async function Page({ params, searchParams }) {
  const { id } = await params;
  const { play } = (await searchParams) || "0";

  const audio = await prisma.audio.findUnique({
    where: { id },
    include: {
      genre: true,
    },
  });

  const recommendedMusicFromProducer = await prisma.audio.findMany({
    where: {
      producer: audio.producer,
      NOT: { id: audio.id },
    },
  });

  if (!audio) {
    return <div className="p-10 text-center">Audio not found</div>;
  }

  const videoId = audio.url;

  return (
    <div className="min-h-screen bg-white text-black px-6 py-10 flex justify-center">
      <div className="w-full">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center text-sm text-gray-600 hover:text-black transition"
        >
          ← Back
        </Link>

        {/* Spotify Layout */}
        <div className="flex flex-col md:flex-row gap-10 mt-10">
          {/* Thumbnail */}
          <div className="min-w-[280px]">
            <iframe
              className="w-full aspect-video"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=${play}&mute=0&controls=1&modestbranding=1&rel=0`}
              title={audio.name}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>

          {/* Music Info */}
          <div className="flex flex-col justify-start space-y-4">
            <p className="uppercase text-sm font-semibold tracking-wider text-gray-500">
              Music
            </p>

            <h1 className="text-xl md:text-2xl font-bold leading-tight ">
              {audio.name}
            </h1>

            {audio.producer & audio.producerUrl && (
              <Link
                href={audio.producerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 text-lg hover:underline font-normal"
              >
                <p>
                  By{" "}
                  <span className="text-black font-bold">{audio.producer}</span>
                </p>
              </Link>
            )}

            <Link href={`/genre/${audio.genre.name}`}>{audio.genre.name}</Link>
          </div>
        </div>

        <div className="mt-8">
          <p className="font-semibold capitalize">
            Recomended From {audio.producer}
          </p>

          <div>
            {recommendedMusicFromProducer.map((item, index) => {
              return (
                <div className="" key={index}>
                  {item.name}
                </div>
              );
            })}
          </div>
        </div>

        {/* Player */}
        <div className="mt-10 rounded-2xl overflow-hidden shadow-xl border border-gray-200"></div>
      </div>
    </div>
  );
}
