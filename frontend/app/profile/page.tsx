"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, LogOut, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

interface StoredUser {
  name?: string;
  fullName?: string;
  firstName?: string;
  username?: string;
  email?: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<StoredUser | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const rawUser = localStorage.getItem("user");
    const hasToken = Boolean(
      localStorage.getItem("token") ||
        localStorage.getItem("accessToken") ||
        localStorage.getItem("auth_token") ||
        localStorage.getItem("jwt")
    );

    if (rawUser) {
      try {
        setUser(JSON.parse(rawUser));
      } catch {
        setUser({ name: rawUser });
      }
      setChecked(true);
      return;
    }

    if (hasToken) {
      setUser({ name: "User" });
      setChecked(true);
      return;
    }

    router.replace("/register");
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("auth_token");
    localStorage.removeItem("jwt");
    localStorage.removeItem("user");
    router.replace("/register");
  };

  if (!checked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#161816] text-sm text-[#98A095]">
        ჩატვირთვა...
      </div>
    );
  }

  const displayName =
    user?.name || user?.fullName || user?.firstName || user?.username || "მომხმარებელი";

  return (
    <div className="min-h-screen bg-[#161816] text-[#EAECE8]">
      <header className="border-b border-[#2D322D] bg-[#161816]">
        <div className="mx-auto flex max-w-[1520px] items-center justify-between px-6 py-4 lg:px-10">
          <Link href="/" className="flex items-center gap-2.5">
            <BrandLogo size={32} />
            <span className="text-base font-semibold tracking-tight">DealRadar</span>
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-lg bg-[#7C9A82] px-4 py-2 text-xs font-semibold text-[#161816] hover:bg-[#8CAB92] transition"
          >
            <span>Dashboard</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1520px] px-6 py-12 lg:px-10">
        <div className="max-w-2xl rounded-2xl border border-[#2D322D] bg-[#1E211E] p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#7C9A82]/20 text-[#9AB59F]">
              <User className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-[#EAECE8]">{displayName}</h1>
              <p className="mt-0.5 text-sm text-[#98A095]">პირადი პროფილი</p>
            </div>
          </div>

          <div className="mt-8 space-y-4 border-t border-[#2D322D] pt-6">
            <div className="flex items-center gap-3 text-sm">
              <User className="h-4 w-4 text-[#7C9A82]" />
              <span className="text-[#98A095]">სახელი:</span>
              <span className="font-medium text-[#EAECE8]">{displayName}</span>
            </div>
            {user?.email && (
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-[#7C9A82]" />
                <span className="text-[#98A095]">ელფოსტა:</span>
                <span className="font-medium text-[#EAECE8]">{user.email}</span>
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl bg-[#7C9A82] px-5 py-2.5 text-sm font-semibold text-[#161816] hover:bg-[#8CAB92] transition"
            >
              <span>Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-xl border border-[#2D322D] bg-[#161816] px-5 py-2.5 text-sm font-medium text-[#EAECE8] hover:border-[#7C9A82] transition cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              <span>გამოსვლა</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
