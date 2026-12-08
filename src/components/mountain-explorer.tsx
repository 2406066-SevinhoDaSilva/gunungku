"use client";

import * as React from "react";
import { Search, X } from "lucide-react";

import { MountainCard } from "@/components/mountain-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Difficulty, Mountain } from "@/lib/mountains";
import { cn } from "@/lib/utils";

const filters: (Difficulty | "Semua")[] = [
  "Semua",
  "Mudah",
  "Menengah",
  "Sulit",
];

export function MountainExplorer({ items }: { items: Mountain[] }) {
  const [query, setQuery] = React.useState("");
  const [difficulty, setDifficulty] = React.useState<Difficulty | "Semua">(
    "Semua",
  );

  const hasil = React.useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return items.filter((mountain) => {
      const cocokKesulitan =
        difficulty === "Semua" || mountain.difficulty === difficulty;
      const cocokKata =
        !keyword ||
        [mountain.nama, mountain.provinsi, mountain.pulau, mountain.basecamp]
          .join(" ")
          .toLowerCase()
          .includes(keyword);
      return cocokKesulitan && cocokKata;
    });
  }, [items, query, difficulty]);

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari gunung, provinsi, atau basecamp..."
            className="pl-9"
            aria-label="Cari gunung"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Hapus pencarian"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <Button
              key={item}
              type="button"
              size="sm"
              variant={difficulty === item ? "default" : "outline"}
              onClick={() => setDifficulty(item)}
              className={cn(difficulty === item && "shadow-sm")}
            >
              {item}
            </Button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        Menampilkan{" "}
        <span className="font-medium text-foreground">{hasil.length}</span> dari{" "}
        {items.length} gunung.
      </p>

      {hasil.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-border p-12 text-center">
          <p className="font-medium">Gunung tidak ditemukan</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Coba kata kunci atau tingkat kesulitan lain.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hasil.map((mountain) => (
            <MountainCard key={mountain.slug} mountain={mountain} />
          ))}
        </div>
      )}
    </div>
  );
}
