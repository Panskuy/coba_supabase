import prisma from "@/lib/prisma";
import React from "react";

const page = async () => {
  const latestAudio = await prisma.audio.findMany({
    orderBy: { createdAt: "desc" },
    take: 10,
  });

  return (
    <main className="mx-auto p-8">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-900">
        Latest Audio
      </h1>

      {latestAudio.length === 0 ? (
        <p className="text-gray-500 text-center text-lg">No audio found</p>
      ) : (
        <div className=" gap-6 space-y-6">
          {latestAudio.map((audio, index) => (
            <article
              key={audio.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 flex items-center gap-4"
            >
              {" "}
              <p>{index + 1}</p>
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-3 truncate">
                  {audio.name}
                </h2>

                <p className="text-gray-500 text-sm mb-4">
                  Created at:{" "}
                  <time dateTime={audio.createdAt.toISOString()}>
                    {new Date(audio.createdAt).toLocaleString()}
                  </time>
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};

export default page;
