import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import React from "react";

const layout = async ({ children }) => {
  const user = await auth();

  if (user) {
    redirect("/");
  }
  return <div>{children}</div>;
};

export default layout;
