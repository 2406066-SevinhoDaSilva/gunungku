"use client";

import * as React from "react";
import Link from "next/link";
import {
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Mail,
  Mountain as MountainIcon,
  Phone,
  Ticket,
  User,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { getMountain, mountains } from "@/lib/mountains";

type FormState = {
  nama: string;
  email: string;
  telepon: string;
  gunung: string;
  tanggal: string;
  jumlah: string;
  catatan: string;
};

type Result = FormState & { kode: string; dibuatPada: string };

const initialState: FormState = {
  nama: "",
  email: "",
  telepon: "",
  gunung: "",
  tanggal: "",
  jumlah: "1",
  catatan: "",
};

export function RegistrationForm({
  defaultGunung = "",
}: {
  defaultGunung?: string;
}) {
  const [form, setForm] = React.useState<FormState>({
    ...initialState,
    gunung: getMountain(defaultGunung) ? defaultGunung : "",
  });
  const [errors, setErrors] = React.useState<Partial<Record<keyof FormState, string>>>({});
  const [result, setResult] = React.useState<Result | null>(null);

  const today = new Date().toISOString().split("T")[0];

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};

    if (form.nama.trim().length < 3) {
      next.nama = "Nama minimal 3 karakter.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Format email tidak valid.";
    }
    if (!/^[0-9+\s-]{9,16}$/.test(form.telepon.trim())) {
      next.telepon = "Nomor telepon 9–16 digit.";
    }
    if (!form.gunung) {
      next.gunung = "Pilih gunung tujuan.";
    }
    if (!form.tanggal) {
      next.tanggal = "Tentukan tanggal pendakian.";
    } else if (form.tanggal < today) {
      next.tanggal = "Tanggal tidak boleh di masa lalu.";
    }
    const jumlah = Number(form.jumlah);
    if (!jumlah || jumlah < 1 || jumlah > 20) {
      next.jumlah = "Jumlah pendaki 1–20 orang.";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    const entry: Result = {
      ...form,
      kode: `GNK-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      dibuatPada: new Date().toISOString(),
    };

    try {
      const stored = JSON.parse(
        window.localStorage.getItem("gunungku:pendaftaran") ?? "[]",
      );
      window.localStorage.setItem(
        "gunungku:pendaftaran",
        JSON.stringify([...stored, entry]),
      );
    } catch {
      // Penyimpanan lokal tidak tersedia — pendaftaran tetap ditampilkan.
    }

    setResult(entry);
  }

  if (result) {
    const mountain = getMountain(result.gunung);

    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-8 text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="size-7" />
        </span>
        <h2 className="mt-5 text-2xl font-bold tracking-tight">
          Pendaftaran berhasil
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Simpan kode pendaftaran berikut untuk ditunjukkan di basecamp.
        </p>

        <div className="mx-auto mt-6 max-w-sm rounded-xl border border-border bg-card p-4 text-left text-sm">
          <p className="text-center font-mono text-xl font-bold tracking-widest text-primary">
            {result.kode}
          </p>
          <dl className="mt-4 space-y-2">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Nama</dt>
              <dd className="font-medium">{result.nama}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Gunung</dt>
              <dd className="font-medium">{mountain?.nama ?? result.gunung}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Tanggal</dt>
              <dd className="font-medium">{result.tanggal}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Jumlah pendaki</dt>
              <dd className="font-medium">{result.jumlah} orang</dd>
            </div>
          </dl>
        </div>

        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Button variant="outline" onClick={() => setResult(null)}>
            Daftar lagi
          </Button>
          <Button asChild>
            <Link href="/gunung">Lihat gunung lain</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nama lengkap" htmlFor="nama" error={errors.nama} icon={<User className="size-4" />}>
          <Input
            id="nama"
            value={form.nama}
            onChange={(event) => update("nama", event.target.value)}
            placeholder="Nama sesuai identitas"
            aria-invalid={Boolean(errors.nama)}
          />
        </Field>

        <Field label="Email" htmlFor="email" error={errors.email} icon={<Mail className="size-4" />}>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="nama@email.com"
            aria-invalid={Boolean(errors.email)}
          />
        </Field>

        <Field label="Nomor telepon" htmlFor="telepon" error={errors.telepon} icon={<Phone className="size-4" />}>
          <Input
            id="telepon"
            inputMode="tel"
            value={form.telepon}
            onChange={(event) => update("telepon", event.target.value)}
            placeholder="08xxxxxxxxxx"
            aria-invalid={Boolean(errors.telepon)}
          />
        </Field>

        <Field label="Gunung tujuan" htmlFor="gunung" error={errors.gunung} icon={<MountainIcon className="size-4" />}>
          <Select
            id="gunung"
            value={form.gunung}
            onChange={(event) => update("gunung", event.target.value)}
            aria-invalid={Boolean(errors.gunung)}
          >
            <option value="">Pilih gunung</option>
            {mountains.map((mountain) => (
              <option key={mountain.slug} value={mountain.slug}>
                {mountain.nama} — {mountain.provinsi}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Tanggal pendakian" htmlFor="tanggal" error={errors.tanggal} icon={<CalendarDays className="size-4" />}>
          <Input
            id="tanggal"
            type="date"
            min={today}
            value={form.tanggal}
            onChange={(event) => update("tanggal", event.target.value)}
            aria-invalid={Boolean(errors.tanggal)}
          />
        </Field>

        <Field label="Jumlah pendaki" htmlFor="jumlah" error={errors.jumlah} icon={<Users className="size-4" />}>
          <Input
            id="jumlah"
            type="number"
            min={1}
            max={20}
            value={form.jumlah}
            onChange={(event) => update("jumlah", event.target.value)}
            aria-invalid={Boolean(errors.jumlah)}
          />
        </Field>
      </div>

      <Field label="Catatan (opsional)" htmlFor="catatan" icon={<ClipboardList className="size-4" />}>
        <Textarea
          id="catatan"
          value={form.catatan}
          onChange={(event) => update("catatan", event.target.value)}
          placeholder="Kebutuhan khusus, permintaan pemandu, atau informasi lain."
        />
      </Field>

      <div className="flex items-center gap-2 rounded-xl bg-muted/60 p-3 text-xs text-muted-foreground">
        <Ticket className="size-4 shrink-0 text-primary" />
        Data pendaftaran disimpan di perangkatmu. Pembayaran dilakukan di
        basecamp sebelum pendakian.
      </div>

      <Button type="submit" size="lg" className="w-full">
        Kirim pendaftaran
      </Button>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  icon,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor} className="flex items-center gap-1.5">
        {icon}
        {label}
      </Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
