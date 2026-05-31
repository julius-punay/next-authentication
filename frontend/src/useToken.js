"use client";

import { useState } from "react";

export const useToken = () => {
  const [token, setTokenInternal] = useState(
    typeof window !== "undefined" ? localStorage.getItem("token") : "",
  );

  const setToken = (newToken) => {
    localStorage.setItem("token", newToken);
    setTokenInternal(newToken);
  };

  return [token, setToken];
};
