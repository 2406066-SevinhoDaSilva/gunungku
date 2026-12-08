import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  Mountain as MountainIcon,
  Route,
  Ticket,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  difficultyVariant,
  getMountain,
  mountains,
} from "@/lib/mountains";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return mountains.map((mountain) => ({ slug: mountain.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const mountain = getMountain(slug);

  if (!mountain) {
    return { title: "Gunung tidak ditemukan" };
  }

  return {
    title: mountain.nama,
    description: mountain.deskripsi.slice(0, 155),
  };
}

export default async function DetailGunungPage({ params }: PageProps) {
  const { slug } = await params;
  const mountain = getMountain(slug);

  if (!mountain) {
    notFound();
  }

  const formatRupiah = (value: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <>
      <section
        className={`relative isolate overflow-hidden bg-gradient-to-br ${mountain.gradient} text-white`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_55%)]" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <Link
            href="/gunung"
            className="inline-flex items-center gap-1.5 text-sm text-white/80 transition-colors hover:text-white"
          >
            <ArrowLeft className="size-4" />
            Kembali ke daftar gunung
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <Badge
              variant={difficultyVariant[mountain.difficulty]}
              className="bg-white/15 text-white dark:text-white"
            >
              {mountain.difficulty}
            </Badge>
            <Badge variant="outline" className="border-white/25 text-white">
              {mountain.pulau}
            </Badge>
          </div>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            {mountain.nama}
          </h1>
          <p className="mt-2 flex items-center gap-2 text-white/80">
            <MapPin className="size-4" />
            {mountain.provinsi} · {mountain.koordinat}
          </p>

          <div className="mt-10 grid max-w-3xl grid-cols-2 gap-6 border-t border-white/15 pt-6 sm:grid-cols-4">
            <div>
              <p className="text-xs text-white/60">Elevasi</p>
              <p className="mt-1 flex items-center gap-1.5 text-lg font-semibold">
                <MountainIcon className="size-4 text-white/70" />
                {mountain.elevasi.toLocaleString("id-ID")} mdpl
              </p>
            </div>
            <div>
              <p className="text-xs text-white/60">Durasi</p>
              <p className="mt-1 flex items-center gap-1.5 text-lg font-semibold">
                <Clock className="size-4 text-white/70" />
                {mountain.durasi}
              </p>
            </div>
            <div>
              <p className="text-xs text-white/60">Basecamp</p>
              <p className="mt-1 flex items-center gap-1.5 text-lg font-semibold">
                <Compass className="size-4 text-white/70" />
                {mountain.basecamp}
              </p>
            </div>
            <div>
              <p className="text-xs text-white/60">Jalur resmi</p>
              <p className="mt-1 flex items-center gap-1.5 text-lg font-semibold">
                <Route className="size-4 text-white/70" />
                {mountain.jalur.length} jalur
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Tentang gunung</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {mountain.deskripsi}
            </p>

            <h2 className="mt-12 text-2xl font-bold tracking-tight">
              Daya tarik
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {mountain.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-xl border border-border bg-card p-3 text-sm"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 text-2xl font-bold tracking-tight">
              Pilihan jalur
            </h2>
            <div className="mt-4 space-y-4">
              {mountain.jalur.map((jalur, index) => (
                <div
                  key={jalur.nama}
                  className="flex gap-4 rounded-2xl border border-border bg-card p-5"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{jalur.nama}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground first-letter:uppercase">
                      {jalur.deskripsi}
                    </p>
                    <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-primary">
                      <Clock className="size-3.5" />
                      Estimasi {jalur.estimasi}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="mt-12 text-2xl font-bold tracking-tight">
              Fasilitas pendakian
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {mountain.fasilitas.map((fasilitas) => (
                <Badge key={fasilitas} variant="secondary" className="py-1.5">
                  {fasilitas}
                </Badge>
              ))}
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h2 className="text-lg font-semibold">Rencanakan pendakian</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Harga tiket masuk kawasan.
              </p>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <Ticket className="size-4" />
                    WNI
                  </dt>
                  <dd className="font-semibold">{formatRupiah(mountain.tiket.wni)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <Ticket className="size-4" />
                    WNA
                  </dt>
                  <dd className="font-semibold">{formatRupiah(mountain.tiket.wna)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <Users className="size-4" />
                    Pemandu
                  </dt>
                  <dd className="font-semibold">Opsional</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <CalendarDays className="size-4" />
                    Musim terbaik
                  </dt>
                  <dd className="font-semibold">Mei – Okt</dd>
                </div>
              </dl>

              <Button asChild className="mt-6 w-full">
                <Link href={`/pendaftaran?gunung=${mountain.slug}`}>
                  Daftar pendakian
                </Link>
              </Button>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Slot terbatas, daftar minimal 7 hari sebelumnya.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
