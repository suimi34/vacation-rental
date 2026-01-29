import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "現地の人から借りる家、体験&スポット - Vacation Rental",
  description: "Vacation Rentalで一生忘れられない旅をしよう。世界中の宿泊先と体験を予約。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
