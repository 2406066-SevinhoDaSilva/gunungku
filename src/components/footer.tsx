import Link from "next/link";
import { Instagram, Mail, MapPin, Mountain } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-muted/40">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Mountain className="size-5" />
            </span>
            <span className="text-lg font-bold tracking-tight">
              GUNUNG<span className="text-primary">KU</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Portal informasi dan pendaftaran pendakian gunung di Indonesia.
            Temukan jalur yang tepat, kenali medannya, dan naik dengan aman
            bersama pemandu lokal.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Jelajahi</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link href="/gunung" className="hover:text-primary">
                Daftar Gunung
              </Link>
            </li>
            <li>
              <Link href="/pendaftaran" className="hover:text-primary">
                Pendaftaran
              </Link>
            </li>
            <li>
              <Link href="/tentang" className="hover:text-primary">
                Tentang Kami
              </Link>
            </li>
            <li>
              <Link href="/kontak" className="hover:text-primary">
                Kontak
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Hubungi</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-primary" />
              halo@gunungku.id
            </li>
            <li className="flex items-center gap-2">
              <Instagram className="size-4 text-primary" />
              @gunungku.id
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-primary" />
              Bandung, Indonesia
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} GUNUNGKU. Dibuat untuk Tugas Praktikum Web.
      </div>
    </footer>
  );
}
