"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const hasAuth = Boolean(
      localStorage.getItem("token") ||
        localStorage.getItem("accessToken") ||
        localStorage.getItem("auth_token") ||
        localStorage.getItem("jwt") ||
        localStorage.getItem("user")
    );

    if (!hasAuth) {
      router.replace("/register");
      return;
    }

    setAuthorized(true);
  }, [router]);

  if (!authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#161816] text-sm text-[#98A095]">
        გადამისამართება რეგისტრაციაზე...
      </div>
    );
  }

  return <>{children}</>;
}
