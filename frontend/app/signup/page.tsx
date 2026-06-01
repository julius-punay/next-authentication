"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useToken } from "../../src/useToken";

function Page() {
  const [, setToken] = useToken();

  const router = useRouter();

  const [emailValue, setEmailValue] = useState("");
  const [passwordValue, setPasswordValue] = useState("");
  const [confirmPasswordValue, setConfirmPasswordValue] = useState("");

  const onSignupClicked = async () => {
    if (passwordValue !== confirmPasswordValue) {
      alert("Passwords do not match");
      return;
    }

    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API}/api/sign-up`,
      {
        email: emailValue,
        password: passwordValue,
      },
    );

    const { token } = response.data;

    setToken(token);

    router.push("../pleaseVerifyEmail");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1>Signup</h1>

      <input
        type="text"
        placeholder="Email"
        value={emailValue}
        onChange={(e) => setEmailValue(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={passwordValue}
        onChange={(e) => setPasswordValue(e.target.value)}
      />

      <input
        type="password"
        placeholder="Confirm Password"
        value={confirmPasswordValue}
        onChange={(e) => setConfirmPasswordValue(e.target.value)}
      />

      <button onClick={onSignupClicked}>Signup</button>
      <button onClick={() => router.push("/login")}>
        Already have an account? Login
      </button>
    </div>
  );
}

export default Page;
