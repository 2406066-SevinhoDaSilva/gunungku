import type { Metadata } from "next";

import { MountainExplorer } from "@/components/mountain-explorer";
import { mountains } from "@/lib/mountains";

export const metadata: Metadata = {
  title: "Daftar Gunung",
  description:
    "Jelajahi gunung-gunung di Indonesia lengkap dengan elevasi, tingkat kesulitan, dan estimasi durasi pendakian.",
};

export default function GunungPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold text-primary">Katalog</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Pilih gunungmu berikutnya
        </h1>
        <p className="mt-3 text-muted-foreground">
          Gunakan pencarian dan filter tingkat kesulitan untuk menemukan jalur
          yang sesuai dengan pengalamanmu.
        </p>
      </div>

      <div className="mt-10">
        <MountainExplorer items={mountains} />
      </div>
    </div>
  );
}
