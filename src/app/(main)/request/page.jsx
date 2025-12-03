import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

const page = async () => {
  const users = await auth();
  const genres = await prisma.genre.findMany();

  if (!users) redirect("/");

  async function action(formData) {
    "use server";

    const genreId = formData.get("genres");
    const url_video_yt = formData.get("url_video_yt");

    if (!users?.user?.id || !genreId || !url_video_yt) {
      throw new Error("Missing required fields");
    }

    let videoId;
    try {
      const url = new URL(url_video_yt);
      videoId = url.searchParams.get("v");
    } catch {
      throw new Error("Invalid YouTube URL");
    }

    if (!videoId) throw new Error("Missing YouTube video ID");

    await prisma.request.create({
      data: {
        userId: users.user.id,
        genreId,
        videoYoutubeId: videoId,
        url_video_yt,
      },
    });

    redirect("/");
  }

  const userRequests = await prisma.request.findMany({
    where: { userId: users?.user?.id || "" },
    include: { genre: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="mx-auto py-10 space-y-10">
      {/* FORM */}
      <form
        action={action}
        className="bg-white shadow-sm border border-gray-200 rounded-xl p-10 space-y-8"
      >
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">
            Request New Music
          </h1>
          <p className="text-gray-500 mt-2">
            Submit link YouTube untuk diproses oleh admin.
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="text-sm font-semibold text-gray-700">
              User Request
            </label>
            <input
              type="text"
              value={users?.user?.name || ""}
              readOnly
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 bg-gray-100 text-gray-700"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700">
              Select Genre
            </label>
            <select
              name="genres"
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3"
              defaultValue={genres[0]?.id || ""}
              required
            >
              {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700">
              YouTube Video URL
            </label>
            <input
              type="url"
              name="url_video_yt"
              placeholder="https://youtube.com/watch?v=xxxx"
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3"
              required
            />
          </div>
        </div>

        <div className="flex items-center justify-center">
          <button
            type="submit"
            className=" relative inline-flex items-center justify-center px-6 py-3 overflow-hidden font-medium transition rounded-xl group"
          >
            <span className="absolute inset-0 flex items-center bg-black justify-center w-full h-full duration-300 -translate-x-full -ml-1 group-hover:ml-0 text-white group-hover:translate-x-0">
              ➜
            </span>
            <span className="absolute flex items-center justify-center w-full h-full transition-all duration-300 transform group-hover:translate-x-full ">
              Submit Request
            </span>
            <span className="invisible">Kembali ke Beranda</span>
          </button>
        </div>
      </form>

      {/* LIST REQUEST */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Request Anda</h2>

        {userRequests.length === 0 ? (
          <p className="text-gray-500">Belum ada request yang dibuat.</p>
        ) : (
          <div className="space-y-4">
            {userRequests.map((req) => {
              const statusColor =
                req.accepted === null
                  ? "bg-gray-200 text-gray-800"
                  : req.accepted === true
                  ? "bg-green-200 text-green-800"
                  : "bg-red-200 text-red-800";

              return (
                <div
                  key={req.id}
                  className="p-5 border border-gray-200 rounded-xl bg-white shadow-sm hover:shadow-md transition"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-gray-900 font-semibold">
                        Genre: {req.genre?.name ?? "Unknown"}
                      </p>
                      <p className="text-sm text-gray-500">
                        Created:{" "}
                        {new Date(req.createdAt).toLocaleString("en-US", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </p>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-md text-sm font-semibold ${statusColor}`}
                    >
                      {req.accepted === null
                        ? "Pending"
                        : req.accepted === true
                        ? "Accepted"
                        : "Rejected"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
};

export default page;
