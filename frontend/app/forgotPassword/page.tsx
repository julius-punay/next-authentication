"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import React from "react";

export default function ForgotPassword() {
  const [errorMessage, setErrorMessage] = React.useState("");
  const [success, setSuccess] = React.useState(false);
  const [emailValue, setEmailValue] = React.useState("");

  const router = useRouter();

  const onSubmit = async () => {
    try {
      await axios.put(
        `${process.env.NEXT_PUBLIC_API}/api/forgot-password/${emailValue}`,
      );

      setSuccess(true);

      setTimeout(() => {
        router.replace("/");
      }, 3000);
    } catch (err: any) {
      console.error(err);

      setErrorMessage(
        err.response?.data?.message || err.message || "Something went wrong",
      );
    }
  };

  return success ? (
    <div>
      <h1>Success</h1>
      <p>Check your email for the password reset link.</p>
    </div>
  ) : (
    <div>
      <h1>Forgot Password</h1>

      <p>
        Enter your email address and we'll send you a link to reset your
        password.
      </p>

      {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}

      <input
        value={emailValue}
        onChange={(e) => setEmailValue(e.target.value)}
        placeholder="Enter your email"
      />

      <button disabled={!emailValue} onClick={onSubmit}>
        Send Reset Link
      </button>
    </div>
  );
}
