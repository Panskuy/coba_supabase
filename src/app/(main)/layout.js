import Navbar from "@/components/Navbar";
import { auth } from "@/lib/auth";
import React from "react";

const layout = async ({ children }) => {
  return (
    <div>
      <Navbar />
      <main className="py-16 px-2 max-w-[1600px] mx-auto">{children}</main>
    </div>
  );
};

export default layout;
