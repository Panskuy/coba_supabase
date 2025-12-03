// lib/prisma.js
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis.__prismaClient__;

const prisma = globalForPrisma ?? new PrismaClient();

if (!globalForPrisma) {
  // Simpan di global supaya hot-reload dev tidak membuat instance baru
  globalThis.__prismaClient__ = prisma;
}

export default prisma;
