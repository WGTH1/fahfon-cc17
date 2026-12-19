import type { Metadata } from "next";
import { Prompt, Unbounded } from "next/font/google";
import "./globals.css";

const prompt = Prompt({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-body",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["600", "800", "900"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "ฟ้าฝน · ClickCamp 17 — พยากรณ์อากาศประเทศไทย",
  description: "เว็บไซต์พยากรณ์อากาศและเรดาร์ฝนแบบเรียลไทม์ ธีม ClickCamp 17 Angry Birds Space",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" suppressHydrationWarning>
      <body className={`${prompt.variable} ${unbounded.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
