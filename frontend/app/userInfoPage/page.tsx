"use client";

import React, { useEffect, useState } from "react";
import { useUser } from "../../src/useUser";
import { useRouter } from "next/navigation";
import { useToken } from "@/src/useToken";
import axios from "axios";

function Page() {
  const user = useUser();

  const router = useRouter();

  const login = () => router.push("/login");

  if (!user) {
    return (
      <div>
        <p>Not logged in</p> <button onClick={login}>Login</button>
      </div>
    );
  }

  const { id, email, info } = user;

  const [token, setToken] = useToken();

  console.log(info);

  const [favoriteFood, setFavoriteFood] = useState(info.favoriteFood);

  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [showErrorMessage, setShowErrorMessage] = useState(false);

  const [hairColor, setHairColor] = useState(info.hairColor);

  const [bio, setBio] = useState(info.bio);

  const logOut = () => {
    localStorage.removeItem("token");

    router.push("/login");
  };

  useEffect(() => {
    if (showSuccessMessage || showErrorMessage) {
      setTimeout(() => {
        setShowSuccessMessage(false);
        setShowErrorMessage(false);
      }, 3000);
    }
  }, [showSuccessMessage, showErrorMessage]);

  const saveChanges = async () => {
    try {
      const response = await axios.put(
        `${process.env.NEXT_PUBLIC_API}/api/users/${id}`,
        { favoriteFood, hairColor, bio },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      const { token: newToken } = response.data;

      setToken(newToken);
      setShowSuccessMessage(true);
    } catch (error) {
      setShowErrorMessage(true);
    }
  };

  return (
    <div className="flex flex-col gap-4 p-10">
      <h1>User Info</h1>

      <p>ID: {id}</p>

      <p>Email: {email}</p>

      <div>
        {showSuccessMessage && (
          <p className="text-green-500">Changes saved successfully!</p>
        )}
        {showErrorMessage && (
          <p className="text-red-500">Error saving changes.</p>
        )}
      </div>

      <input
        value={favoriteFood}
        onChange={(e) => setFavoriteFood(e.target.value)}
        placeholder="Favorite Food"
      />

      <input
        value={hairColor}
        onChange={(e) => setHairColor(e.target.value)}
        placeholder="Hair Color"
      />

      <textarea
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        placeholder="Bio"
      />

      <button onClick={logOut}>Log Out</button>
      <button onClick={saveChanges}>Save Changes</button>
    </div>
  );
}

export default Page;
