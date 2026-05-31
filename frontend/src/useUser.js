import { useMemo } from "react";
import { useToken } from "./useToken";

export const useUser = () => {
  const [token] = useToken();

  const user = useMemo(() => {
    if (!token) return null;

    try {
      const encodedPayload = token.split(".")[1];

      return JSON.parse(atob(encodedPayload));
    } catch (err) {
      console.error("Invalid token:", err);
      return null;
    }
  }, [token]);

  return user;
};
