import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SIPPO — Sistem Informasi Pengajuan dan Pengelolaan Operasional",
  description:
    "SIPPO sedang dibangun untuk mendukung pengajuan dan pengelolaan operasional dalam satu alur yang jelas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
