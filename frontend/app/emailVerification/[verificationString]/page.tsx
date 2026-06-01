"use client";

import { useToken } from "@/src/useToken";
import axios from "axios";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

import EmailVerificationFail from "../component/EmailVerificationFail";
import EmailVerificationSuccess from "../component/EmailVerificationSuccess";

export default function Page() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);

  const params = useParams();
  const verificationString = params.verificationString as string;

  const [, setToken] = useToken();

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const response = await axios.put(
          `${process.env.NEXT_PUBLIC_API}/api/verify-email`,
          {
            verificationString,
          },
        );

        const { token } = response.data;

        setToken(token);
        setIsSuccess(true);
      } catch (error) {
        console.error(error);
        setIsSuccess(false);
      } finally {
        setIsLoading(false);
      }
    };

    if (verificationString) {
      verifyEmail();
    }
  }, [verificationString, setToken]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isSuccess) {
    return <EmailVerificationFail />;
  }

  return <EmailVerificationSuccess />;
}
