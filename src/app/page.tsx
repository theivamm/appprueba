"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Home() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/dashboard");
    } else {
      router.replace("/login");
    }
  }, [isAuthenticated, router]);

  return (
    <div className="flex flex-1 items-center justify-center min-h-screen bg-[#f5f5f8]">
      <div className="w-8 h-8 rounded-full border-2 border-[#b8b5e0] border-t-transparent animate-spin" />
    </div>
  );
}
