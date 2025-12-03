import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import prisma from "@/lib/prisma";
import React from "react";

const page = async () => {
  const users = await prisma.user.findMany({
    include: {
      _count: {
        select: { requests: true },
      },
    },
  });

  return (
    <Table className={"text-center"}>
      <TableCaption>List User</TableCaption>

      <TableHeader className={"text-center"}>
        <TableRow className={"text-center"}>
          <TableHead className={"text-center"}>No</TableHead>
          <TableHead className={"text-center"}>Name</TableHead>
          <TableHead className={"text-center"}>Email</TableHead>
          <TableHead className={"text-center"}>Role</TableHead>
          <TableHead className={"text-center"}>Jumlah Request</TableHead>
          <TableHead className={"text-center"}>Actions</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {users.map((user, index) => (
          <TableRow key={user.id} className="hover:bg-muted/50">
            <TableCell>{index + 1}</TableCell>
            <TableCell>{user.name}</TableCell>
            <TableCell>{user.email}</TableCell>
            <TableCell>{user.role || "USER"}</TableCell>
            <TableCell>{user._count.requests}</TableCell>
            <TableCell>nanti disini action</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default page;
