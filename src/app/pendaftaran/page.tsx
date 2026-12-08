import type { Metadata } from "next";

import { RegistrationForm } from "@/components/registration-form";

export const metadata: Metadata = {
  title: "Pendaftaran Pendakian",
  description:
    "Daftar pendakian gunung secara online. Pilih gunung, tanggal, dan jumlah pendaki, lalu simpan kode pendaftaranmu.",
};

type PageProps = {
  searchParams: Promise<{ gunung?: string }>;
};

export default async function PendaftaranPage({ searchParams }: PageProps) {
  const { gunung } = await searchParams;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
      <div className="max-w-xl">
        <p className="text-sm font-semibold text-primary">Formulir</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Daftar pendakian
        </h1>
        <p className="mt-3 text-muted-foreground">
          Isi data di bawah ini. Setelah dikirim, kamu akan menerima kode
          pendaftaran yang perlu ditunjukkan di basecamp.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <RegistrationForm defaultGunung={gunung ?? ""} />
      </div>
    </div>
  );
}
