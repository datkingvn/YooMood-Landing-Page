import { Nunito, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata = {
  title: "YooMood · Chia sẻ cảm xúc dễ thương",
  description:
    "YooMood – Ứng dụng nhỏ xinh để bạn ghi lại, chia sẻ và nhìn lại hành trình cảm xúc mỗi ngày.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body
        className={`${nunito.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
