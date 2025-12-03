"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function acceptRequest(formData) {
  const id = formData.get("id");

  const req = await prisma.request.findUnique({
    where: { id },
    include: { genre: true, user: true },
  });

  const accepted = await prisma.request.update({
    where: { id },
    data: { accepted: true },
  });

  if (!req) return;

  await prisma.audio.create({
    data: {
      name: `Request - ${req.user?.name}`,
      url: req.url_video_yt,
      duration: 0,
      format: "mp3",
      genreId: req.genreId,
      thumbnail: "",
    },
  });

  revalidatePath("/admin");
}

export async function rejectRequest(formData) {
  const id = formData.get("id");
  await prisma.request.update({ where: { id }, data: { accepted: false } });

  revalidatePath("/admin");
}

export async function rejectRequestUpdate(id) {
  await prisma.request.update({ where: { id }, data: { accepted: null } });

  revalidatePath("/admin");
}

export async function rejectRequestDelete(id) {
  await prisma.request.delete({ where: { id } });

  revalidatePath("/admin");
}
