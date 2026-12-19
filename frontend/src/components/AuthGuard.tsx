"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest, ApiError } from "@/lib/api";
import { clearToken, getToken } from "@/lib/auth";

export default function AuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    async function checkSession() {
      if (!getToken()) {
        router.replace("/login");
        return;
      }

      try {
        await apiRequest("/api/auth/me");
        setAllowed(true);
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          clearToken();
          router.replace("/login");
          return;
        }

        setAllowed(false);
      }
    }

    checkSession();
  }, [router]);

  if (!allowed) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-zinc-600">Checking session...</p>
      </main>
    );
  }

  return children;
}
