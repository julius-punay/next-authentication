"use client";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

function Page() {
  const router = useRouter();

  useEffect(() => {
    setTimeout(() => {
      router.replace("/");
    }, 3000);
  }, [router]);

  return (
    <div>
      <h1>Thanks for signing up!</h1>
      <p>
        A verification email has been sent to the email address you provided.
        Please verify your email to unlock full site features.
      </p>
    </div>
  );
}

export default Page;
