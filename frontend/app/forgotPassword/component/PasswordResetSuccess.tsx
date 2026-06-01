"use client";

import { useRouter } from "next/navigation";

export default function PasswordResetSuccess() {
  const router = useRouter();

  return (
    <div>
      <h1>Password Reset Successful!</h1>

      <p>Your password has been reset successfully.</p>

      <button onClick={() => router.push("/login")}>Back to Login</button>
    </div>
  );
}
