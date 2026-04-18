import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400","600","700"]
});

export const metadata: Metadata = {
  title: "Một món quà nhỏ 🌿",
  description: "Gửi bạn một chút bình yên",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className={quicksand.className}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}