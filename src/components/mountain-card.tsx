import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, Mountain as MountainIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { AnimatedCard } from "@/components/ui/animated-card";
import {
  difficultyVariant,
  type Mountain,
} from "@/lib/mountains";

export function MountainCard({ mountain }: { mountain: Mountain }) {
  return (
    <AnimatedCard className="h-full">
      <Link
        href={`/gunung/${mountain.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow duration-300 hover:shadow-xl"
      >
        <div
          className={`relative h-44 overflow-hidden bg-gradient-to-br ${mountain.gradient}`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.28),transparent_60%)]" />
          <svg
            viewBox="0 0 400 140"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-24 w-full text-white/15"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M0 140 L60 62 L104 96 L168 22 L226 78 L280 44 L336 100 L400 58 L400 140 Z" />
          </svg>
          <svg
            viewBox="0 0 400 140"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-16 w-full text-white/10"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M0 140 L48 96 L112 128 L196 74 L260 112 L318 86 L400 120 L400 140 Z" />
          </svg>

          <div className="absolute top-3 left-3 flex items-center gap-2">
            <Badge variant={difficultyVariant[mountain.difficulty]}>
              {mountain.difficulty}
            </Badge>
          </div>
          <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/35 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
            <MountainIcon className="size-3.5" />
            {mountain.elevasi.toLocaleString("id-ID")} mdpl
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-semibold tracking-tight">{mountain.nama}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="size-3.5" />
            {mountain.provinsi}
          </p>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {mountain.deskripsi}
          </p>

          <div className="mt-auto flex items-center justify-between pt-5 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5" />
              {mountain.durasi}
            </span>
            <span className="flex items-center gap-1 font-medium text-primary">
              Detail jalur
              <ArrowUpRight className="size-3.5" />
            </span>
          </div>
        </div>
      </Link>
    </AnimatedCard>
  );
}
