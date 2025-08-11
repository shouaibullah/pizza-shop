"use client";

import { AuthPage } from '@/components/AuthPage';
import { Toaster } from "@/components/ui/sonner";

export default function AuthPreviewPage() {
  return (
    <main className="min-h-screen">
      <AuthPage />
      <Toaster />
    </main>
  );
}