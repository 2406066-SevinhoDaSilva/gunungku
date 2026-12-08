import Link from "next/link";
import {
  ArrowRight,
  Compass,
  MapPinned,
  Mountain as MountainIcon,
  ShieldCheck,
  Tent,
  TrendingUp,
} from "lucide-react";

import { MountainCard } from "@/components/mountain-card";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { Spotlight } from "@/components/ui/spotlight";
import { mountains, rataRataElevasi } from "@/lib/mountains";

const keunggulan = [
  {
    icon: Compass,
    judul: "Informasi jalur lengkap",
    deskripsi:
      "Setiap gunung dilengkapi deskripsi jalur, estimasi waktu, dan tingkat kesulitan yang akurat.",
  },
  {
    icon: ShieldCheck,
    judul: "Pendakian lebih aman",
    deskripsi:
      "Pemandu lokal bersertifikat dan fasilitas keselamatan sudah termasuk dalam paket pendakian.",
  },
  {
    icon: MapPinned,
    judul: "Pendaftaran mudah",
    deskripsi:
      "Daftar secara online, pilih gunung dan tanggal, lalu simpan bukti pendaftaranmu dalam satu klik.",
  },
];

export default function HomePage() {
  const unggulan = mountains.slice(0, 3);

  return (
    <>
      {/* Hero + Aceternity Spotlight */}
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        <Spotlight
          className="-top-40 left-0 md:-top-20 md:left-60"
          fill="white"
        />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.25),transparent_55%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-background to-transparent" />

        <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 pt-24 pb-28 text-center sm:px-6 md:pt-32">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-emerald-200 backdrop-blur">
            <MountainIcon className="size-3.5" />
            Portal pendakian gunung Indonesia
          </span>

          <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl">
            Taklukkan puncak,{" "}
            <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent">
              rayakan perjalanan
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            GUNUNGKU membantumu menemukan gunung yang tepat, memahami medan
            jalurnya, dan mendaftar pendakian dengan cepat — dari Rinjani sampai
            Bromo.
          </p>

          <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/gunung">
                Jelajahi Gunung
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white sm:w-auto"
            >
              <Link href="/pendaftaran">Daftar Pendakian</Link>
            </Button>
          </div>

          <dl className="mt-16 grid w-full max-w-2xl grid-cols-3 gap-4 border-t border-white/10 pt-8">
            <div>
              <dt className="text-xs text-slate-400">Gunung terkurasi</dt>
              <dd className="mt-1 text-2xl font-semibold text-white">
                {mountains.length}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Rata-rata elevasi</dt>
              <dd className="mt-1 text-2xl font-semibold text-white">
                {rataRataElevasi().toLocaleString("id-ID")}
                <span className="ml-1 text-xs font-normal text-slate-400">
                  mdpl
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Tingkat kesulitan</dt>
              <dd className="mt-1 text-2xl font-semibold text-white">3</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Keunggulan */}
      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-primary">Kenapa GUNUNGKU</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Semua yang pendaki butuhkan sebelum berangkat
          </h2>
          <p className="mt-3 text-muted-foreground">
            Dari riset jalur sampai bukti pendaftaran, semuanya tersedia dalam
            satu platform.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {keunggulan.map((item, index) => (
            <Reveal key={item.judul} delay={index * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="size-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{item.judul}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.deskripsi}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gunung unggulan + Aceternity AnimatedCard */}
      <section className="border-y border-border/60 bg-muted/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-primary">Gunung pilihan</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Mulai dari tiga jalur favorit
              </h2>
              <p className="mt-3 max-w-xl text-muted-foreground">
                Arahkan kursor ke kartu untuk melihat efek 3D-nya.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/gunung">
                Lihat semua gunung
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {unggulan.map((mountain, index) => (
              <Reveal key={mountain.slug} delay={index * 0.08} className="h-full">
                <MountainCard mountain={mountain} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-700 to-slate-900 px-6 py-14 text-center text-white sm:px-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.2),transparent_60%)]" />
            <Tent className="mx-auto size-10 text-emerald-200" />
            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              Siap untuk pendakian berikutnya?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-emerald-50/90">
              Pilih gunung, tentukan tanggal, dan amankan slot pendakianmu
              sekarang. Prosesnya kurang dari satu menit.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-white text-emerald-800 hover:bg-emerald-50"
              >
                <Link href="/pendaftaran">
                  <TrendingUp className="size-4" />
                  Daftar sekarang
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/kontak">Tanya tim kami</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
