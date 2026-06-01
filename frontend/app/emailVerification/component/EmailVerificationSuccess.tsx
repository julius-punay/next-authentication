"use client";

import { useRouter } from "next/navigation";

export default function EmailVerificationSuccess() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center gap-4 mt-10">
      <h1 className="text-2xl font-bold">Success!</h1>

      <p>Thanks for verifying your email. You can now use all app features.</p>

      <button
        onClick={() => router.push("../../userInfoPage")}
        className="px-4 py-2 bg-green-500 text-white rounded"
      >
        Go to Home Page
      </button>
    </div>
  );
}
