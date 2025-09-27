"use client";

import Button from "@/components/ui/Button";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex h-screen flex-col items-center justify-center gap-6 bg-gradient-to-br from-blue-50 to-gray-100">
      <h1 className="text-3xl font-bold">Welcome to LinkedIn Clone</h1>
      <p className="text-gray-600">Choose your role to continue:</p>
      <div className="flex gap-4">
        <Link href="/jobseeker">
          <Button variant="primary">Jobseeker</Button>
        </Link>
        <Link href="/recruiter">
          <Button variant="secondary">Recruiter</Button>
        </Link>
        <Link href="/admin">
          <Button variant="outline">Admin</Button>
        </Link>
      </div>
    </main>
  );
}
