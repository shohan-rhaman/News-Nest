"use client";

import React from "react";
import avater from "@/assets/user.png";
import Image from "next/image";
import NavLink from "./NavLink";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function Navbar() {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  console.log(isPending);

  return (
    <nav className="w-full max-w-7xl mx-auto px-4 py-3 flex items-center">
      {/* Left Spacer (Takes 1/3 space) */}
      <div className="flex-1"></div>

      {/* Center Links */}
      <ul className="flex items-center justify-center gap-6 text-gray-700">
        <li>
          <NavLink href="/">Home</NavLink>
        </li>
        <li>
          <NavLink href="/about">About</NavLink>
        </li>
        <li>
          <NavLink href="/career">Career</NavLink>
        </li>
      </ul>

      {/* Right Avatar & Login (Takes 1/3 space, pushes content to far right) */}
      {isPending ? (
        <div className="flex-1 flex items-center justify-end">
          <span className="loading loading-spinner text-success"></span>
        </div>
      ) : user ? (
        <div className="flex-1 flex items-center justify-end gap-3">
          <p className="text-sm">{user?.name}</p>
          <Image
            src={user?.image || avater}
            alt={user?.name || "User"}
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
          <Link href={"/"}>
            <button onClick={async()=> await authClient.signOut()} className="btn bg-emerald-500 hover:bg-emerald-400 text-white px-5">
              Logout
            </button>
          </Link>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-end gap-3">
          <Link href={"/login"}>
            <button className="btn bg-emerald-500 hover:bg-emerald-400 text-white px-5">
              Login
            </button>
          </Link>
        </div>
      )}
    </nav>
  );
}
