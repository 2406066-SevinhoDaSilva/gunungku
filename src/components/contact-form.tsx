"use client";

import * as React from "react";
import { CheckCircle2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [sent, setSent] = React.useState(false);
  const [error, setError] = React.useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Masukkan email yang valid.");
      return;
    }

    setError("");
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-10 text-center">
        <CheckCircle2 className="size-10 text-emerald-600 dark:text-emerald-400" />
        <h2 className="mt-4 text-xl font-semibold">Pesan terkirim</h2>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Terima kasih sudah menghubungi GUNUNGKU. Tim kami akan membalas
          dalam 1×24 jam kerja.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
          Kirim pesan lain
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="kontak-nama">Nama</Label>
          <Input id="kontak-nama" name="nama" placeholder="Nama kamu" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="kontak-email">Email</Label>
          <Input
            id="kontak-email"
            name="email"
            type="email"
            placeholder="nama@email.com"
            required
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="kontak-pesan">Pesan</Label>
        <Textarea
          id="kontak-pesan"
          name="pesan"
          placeholder="Tulis pertanyaanmu tentang pendakian..."
          required
        />
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
      <Button type="submit" className="w-full">
        <Send className="size-4" />
        Kirim pesan
      </Button>
    </form>
  );
}
