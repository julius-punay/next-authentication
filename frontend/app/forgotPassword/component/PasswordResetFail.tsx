"use client";

import { useRouter } from "next/navigation";

export default function PasswordResetFail() {
  const router = useRouter();

  return (
    <div>
      <h1>Oh No!</h1>

      <p>Something went wrong while trying to reset your password.</p>

      <button onClick={() => router.push("/login")}>Back to Login</button>
    </div>
  );
}
