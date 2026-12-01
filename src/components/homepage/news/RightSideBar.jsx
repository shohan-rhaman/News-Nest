"use client";

import { authClient } from "@/lib/auth-client";
import React from "react";
import { FaGithub, FaGoogle } from "react-icons/fa";

const RightSideBar = () => {
  const handleGoogleSignin = async () => {
    const data = await authClient.signIn.social({
      provider: "google",
    });
  };

  const handleGithubSignIn = async()=>{
    const data = await authClient.signIn.social({
        provider: "github"
    })
  }

  return (
    <div>
      <div
        className="flex items-center gap-4 btn border-blue-200 text-blue-500 mt-4"
        onClick={handleGoogleSignin}
      >
        <FaGoogle />
        Login With Google
      </div>
      <div
        className="flex items-center gap-4 btn border-gray-300 text-black-500 mt-2"
        onClick={handleGithubSignIn}
      >
        <FaGithub />
        Login With Github
      </div>
    </div>
  );
};

export default RightSideBar;
