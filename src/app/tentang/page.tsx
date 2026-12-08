import type { Metadata } from "next";
import Link from "next/link";
import { Compass, HeartHandshake, Leaf, Mountain, ShieldCheck } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "GUNUNGKU adalah portal pendakian yang menghubungkan pendaki dengan jalur, pemandu lokal, dan informasi keselamatan gunung di Indonesia.",
};

const nilai = [
  {
    icon: ShieldCheck,
    judul: "Keselamatan dulu",
    deskripsi:
      "Setiap rekomendasi jalur mempertimbangkan kondisi medan, cuaca, dan status aktivitas gunung.",
  },
  {
    icon: Leaf,
    judul: "Jaga alam",
    deskripsi:
      "Kami mendorong prinsip leave no trace dan mendukung pengelolaan sampah di jalur pendakian.",
  },
  {
    icon: HeartHandshake,
    judul: "Dukung warga lokal",
    deskripsi:
      "Pemandu dan porter berasal dari desa sekitar basecamp sehingga manfaatnya kembali ke komunitas.",
  },
];

export default function TentangPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <Reveal className="max-w-3xl">
        <p className="text-sm font-semibold text-primary">Tentang GUNUNGKU</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
          Membantu pendaki naik dengan{" "}
          <span className="text-primary">lebih siap</span>
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          GUNUNGKU lahir dari pengalaman sederhana: informasi pendakian sering
          tersebar di banyak tempat, dari grup chat sampai blog yang sudah usang.
          Kami merapikannya menjadi satu katalog yang jelas — jalur, elevasi,
          fasilitas, tiket, dan cara mendaftar.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {nilai.map((item, index) => (
          <Reveal key={item.judul} delay={index * 0.08}>
            <div className="h-full rounded-2xl border border-border bg-card p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <item.icon className="size-5" />
              </span>
              <h2 className="mt-5 text-lg font-semibold">{item.judul}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.deskripsi}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid gap-10 rounded-3xl border border-border bg-muted/40 p-8 md:grid-cols-2 md:p-12">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Misi kami</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Membuat pendakian gunung di Indonesia lebih mudah direncanakan dan
            lebih aman dijalankan. Kami percaya bahwa puncak terbaik adalah
            puncak yang bisa dicapai dan ditinggalkan tanpa meninggalkan jejak
            buruk.
          </p>
          <Button asChild className="mt-6">
            <Link href="/gunung">
              <Compass className="size-4" />
              Mulai jelajahi
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4 self-start">
          <div className="rounded-2xl border border-border bg-card p-5">
            <Mountain className="size-5 text-primary" />
            <p className="mt-3 text-2xl font-bold">6</p>
            <p className="text-xs text-muted-foreground">Gunung terkurasi</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5">
            <Compass className="size-5 text-primary" />
            <p className="mt-3 text-2xl font-bold">15</p>
            <p className="text-xs text-muted-foreground">Jalur terdokumentasi</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5">
            <ShieldCheck className="size-5 text-primary" />
            <p className="mt-3 text-2xl font-bold">100%</p>
            <p className="text-xs text-muted-foreground">Pemandu lokal</p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-5">
            <Leaf className="size-5 text-primary" />
            <p className="mt-3 text-2xl font-bold">0</p>
            <p className="text-xs text-muted-foreground">Toleransi sampah</p>
          </div>
        </div>
      </div>
    </div>
  );
}
