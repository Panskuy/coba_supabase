import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableCell,
  TableHead,
  TableCaption,
} from "@/components/ui/table";

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import { acceptRequest, rejectRequest } from "./actions";
import { Check } from "lucide-react";
import { ActionButtonsRequest } from "./components/ActionButtons";

const page = async () => {
  const users = await auth();
  if (!users) redirect("/");

  const requests = await prisma.request.findMany({
    include: { genre: true, user: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <Table>
        <TableCaption>List request dari user</TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Genre</TableHead>
            <TableHead>YouTube URL</TableHead>
            <TableHead>Video ID</TableHead>
            <TableHead>Requested At</TableHead>
            <TableHead className="text-center">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {requests.map((req) => (
            <TableRow key={req.id} className="hover:bg-muted/50">
              <TableCell>{req.user?.name ?? "Unknown"}</TableCell>
              <TableCell>{req.genre?.name ?? "Unknown"}</TableCell>
              <TableCell>
                <Link
                  href={req.url_video_yt}
                  target="_blank"
                  className="hover:underline text-blue-600"
                >
                  {req.url_video_yt.length > 40
                    ? req.url_video_yt.slice(0, 40) + "..."
                    : req.url_video_yt}
                </Link>
              </TableCell>

              <TableCell>{req.videoYoutubeId}</TableCell>

              <TableCell>
                {new Date(req.createdAt).toLocaleString("en-US", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </TableCell>

              <TableCell className="flex items-center justify-center">
                {req.accepted === null ? (
                  <div className="flex gap-2 justify-center">
                    <form action={acceptRequest}>
                      <input type="hidden" name="id" value={req.id} />
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                      >
                        Accept
                      </Button>
                    </form>

                    <form action={rejectRequest}>
                      <input type="hidden" name="id" value={req.id} />
                      <Button size="sm" variant="destructive">
                        Reject
                      </Button>
                    </form>
                  </div>
                ) : req.accepted === true ? (
                  // Jika diterima
                  <p className="font-bold flex items-center gap-1 text-green-600">
                    <Check size={18} /> Accepted
                  </p>
                ) : (
                  // Jika ditolak
                  <ActionButtonsRequest id={req.id} />
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default page;
