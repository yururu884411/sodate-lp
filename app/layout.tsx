import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ソダーテ（So Date）- AIがあなたの習慣を一緒に育てる",
  description: "毎日一言書くだけで、AIがあなたの性格や傾向を理解して続けやすいアドバイスをくれる習慣コーチアプリ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
