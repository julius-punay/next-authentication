import Link from "next/link";
import React from "react";

function Page() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <button>
        <Link href="/login">Login</Link>
      </button>

      <button>
        <Link href="/signup">Register</Link>
      </button>
    </div>
  );
}

export default Page;
