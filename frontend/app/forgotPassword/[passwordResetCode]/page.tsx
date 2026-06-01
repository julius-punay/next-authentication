"use client";

import axios from "axios";
import { useParams } from "next/navigation";
import React from "react";

import PasswordResetFail from "../component/PasswordResetFail";
import PasswordResetSuccess from "../component/PasswordResetSuccess";

export default function Page() {
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [isFailure, setIsFailure] = React.useState(false);

  const [passwordValue, setPasswordValue] = React.useState("");
  const [confirmPasswordValue, setConfirmPasswordValue] = React.useState("");

  const params = useParams();

  const passwordResetCode = params.passwordResetCode as string;

  const onResetPasswordClicked = async () => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API}/api/user/${passwordResetCode}/reset-password`,
        {
          newPassword: passwordValue,
        },
      );

      setIsSuccess(true);
    } catch (error) {
      setIsFailure(true);
    }
  };

  if (isFailure) {
    return <PasswordResetFail />;
  }

  if (isSuccess) {
    return <PasswordResetSuccess />;
  }

  return (
    <div>
      <h1>Password Reset</h1>

      <p>Please enter your new password below.</p>

      <input
        type="password"
        placeholder="New Password"
        value={passwordValue}
        onChange={(e) => setPasswordValue(e.target.value)}
      />

      <input
        type="password"
        placeholder="Confirm New Password"
        value={confirmPasswordValue}
        onChange={(e) => setConfirmPasswordValue(e.target.value)}
      />

      <button
        disabled={
          !passwordValue ||
          !confirmPasswordValue ||
          passwordValue !== confirmPasswordValue
        }
        onClick={onResetPasswordClicked}
      >
        Reset Password
      </button>
    </div>
  );
}
