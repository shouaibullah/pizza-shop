"use client";

import { PizzaBuilder } from '@/components/PizzaBuilder';
import { Toaster } from "@/components/ui/sonner";

export default function PizzaBuilderPage() {
  return (
    <main className="min-h-screen bg-background">
      <PizzaBuilder />
      <Toaster />
    </main>
  );
}