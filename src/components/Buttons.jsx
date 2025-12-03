"use client";

import { signOut } from "next-auth/react";
import Link from "next/link";

export function SigninButtons() {
  return (
    <Link
      href={"/sign-in"}
      className="text-sm px-5 py-1.5 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 transition duration-300 shadow-md hover:shadow-lg"
      aria-label="Sign in"
    >
      Sign In
    </Link>
  );
}

export function SignoutButtons() {
  return (
    <button
      onClick={() => signOut()}
      className="text-sm px-5 py-1.5 rounded-md bg-red-600 text-white font-semibold hover:bg-red-700 transition duration-300 shadow-md hover:shadow-lg"
      aria-label="Sign out"
    >
      Sign Out
    </button>
  );
}

// Contoh penggunaan:
// import { SigninButton, SignoutButton } from './path-to-buttons';

// function AuthButtons() {
//   const { data: session } = useSession();

//   return session ? <SignoutButton /> : <SigninButton />;
// }
