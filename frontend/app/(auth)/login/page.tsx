"use client";

import { LoginForm } from "@/components/auth/LoginForm";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dashboard-bg py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-dashboard-text">
            Sign in to your account
          </h2>
          <p className="mt-2 text-center text-sm text-dashboard-text-muted">
            Or{" "}
            <Link href="/register" className="font-medium text-[#0099FF] hover:text-[#0099FF]/80">
              create a new account
            </Link>
          </p>
        </div>
        <div className="glass-surface py-8 px-6">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}


