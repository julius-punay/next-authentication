"use client";

import { useRouter } from "next/navigation";

export default function EmailVerificationFail() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center gap-4 mt-10">
      <h1 className="text-2xl font-bold">Oh No!</h1>

      <p>Something went wrong while trying to verify your email.</p>

      <button
        onClick={() => router.push("/signup")}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Back to Sign Up
      </button>
    </div>
  );
}
