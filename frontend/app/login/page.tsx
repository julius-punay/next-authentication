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

  const onLoginClicked = async () => {
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API}/api/log-in`,
      {
        email: emailValue,
        password: passwordValue,
      },
    );

    console.log(response);

    const { token } = response.data;

    setToken(token);

    router.push("/userInfoPage");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1>Login</h1>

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

      <button onClick={onLoginClicked}>Login</button>
      <button onClick={() => router.push("/signup")}>
        Dont have an account? Signup
      </button>
    </div>
  );
}

export default Page;
