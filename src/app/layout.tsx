import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Ruang — Membaca dunia, memahami sekitar", description: "Berita dan perspektif pilihan untuk melihat dunia dengan lebih jernih." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id"><body>{children}</body></html>; }
