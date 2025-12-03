import { auth } from "@/lib/auth";
import Link from "next/link";
import React from "react";
import AdminNav from "./components/Nav";
import { redirect } from "next/navigation";

const layout = async ({ children }) => {
  const users = await auth();
  if (!users || users.user.role !== "admin") {
    redirect("/");
  }
  return (
    <div className="p-12 max-w-[1800px] mx-auto">
      <h1 className="mb-8 text-3xl font-bold">Hello, {users.user.name}</h1>

      <AdminNav />
      <main>{children}</main>
    </div>
  );
};

export default layout;
