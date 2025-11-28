"use client";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const page = () => {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  return (
    <div className="w-full min-h-screen h-full bg-black text-white flex justify-center items-center">
      <div className="px-8 w-[500px] bg-slate-100 text-black py-6 rounded">
        <div className="text-center text-base md:text-2xl font-bold">
          Sign up
        </div>
        <div className="mt-6 flex flex-col">
          <label className="text-base text-slate-900 font-medium">Name</label>
          <input
            type="text"
            className="px-4 mt-1 border border-gray-800 outline-none focus:ring focus:ring-gray-800 py-1.5 rounded-md text-base font-medium"
            placeholder="Enter your Name"
          />
        </div>
        <div className="mt-4 flex flex-col">
          <label className="text-base text-slate-900 font-medium">Email</label>
          <input
            type="text"
            className="px-4 mt-1 border border-gray-800 outline-none focus:ring focus:ring-gray-800 py-1.5 rounded-md text-base font-medium"
            placeholder="Enter your Email"
          />
        </div>
        <div className="mt-4 flex flex-col relative">
          <label className="text-base text-slate-900 font-medium">
            Password
          </label>
          <input
            type={showPassword ? "text" : "password"}
            className="px-4 mt-1 border border-gray-800 outline-none focus:ring focus:ring-gray-800 py-1.5 rounded-md text-base font-medium"
            placeholder="Password"
          />
          {showPassword ? (
            <div className="absolute top-9 right-3 cursor-pointer">
              <Eye onClick={() => setShowPassword(!showPassword)} />
            </div>
          ) : (
            <div className="absolute top-9 right-3 cursor-pointer">
              <EyeOff onClick={() => setShowPassword(!showPassword)} />
            </div>
          )}
        </div>
        <div className="mt-5 text-center">
          <button className="w-full px-4 py-2 bg-black text-white rounded-md hover:bg-slate-900 cursor-pointer">
            Sign Up
          </button>
          <p className="mt-2">
            Already have an account?{" "}
            <span
              className="font-bold underline cursor-pointer text-indigo-600"
              onClick={() => router.push("/login")}
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
