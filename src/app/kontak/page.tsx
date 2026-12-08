import type { Metadata } from "next";
import { Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi tim GUNUNGKU untuk pertanyaan seputar jalur, pendaftaran, dan pendakian gunung di Indonesia.",
};

const kontak = [
  {
    icon: Mail,
    label: "Email",
    nilai: "halo@gunungku.id",
  },
  {
    icon: Phone,
    label: "Telepon / WhatsApp",
    nilai: "+62 812 3456 7890",
  },
  {
    icon: Instagram,
    label: "Instagram",
    nilai: "@gunungku.id",
  },
  {
    icon: MapPin,
    label: "Alamat",
    nilai: "Jl. Cihampelas No. 12, Bandung, Jawa Barat",
  },
];

export default function KontakPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <Reveal className="max-w-2xl">
        <p className="text-sm font-semibold text-primary">Kontak</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Ada yang ingin ditanyakan?
        </h1>
        <p className="mt-3 text-muted-foreground">
          Tim kami siap membantu perencanaan pendakianmu — dari pemilihan jalur
          sampai persiapan logistik.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          {kontak.map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <item.icon className="size-5" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="mt-0.5 font-medium">{item.nilai}</p>
              </div>
            </div>
          ))}

          <div className="flex items-start gap-4 rounded-2xl border border-border bg-muted/40 p-5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Clock className="size-5" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">Jam operasional</p>
              <p className="mt-0.5 font-medium">Senin – Sabtu, 08.00 – 17.00 WIB</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <h2 className="text-lg font-semibold">Kirim pesan</h2>
          <p className="mt-1 mb-6 text-sm text-muted-foreground">
            Kami membalas paling lambat 1×24 jam kerja.
          </p>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
