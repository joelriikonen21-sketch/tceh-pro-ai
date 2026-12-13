import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TCEH PRO AI 2.0",
  description: "TCEH PRO -tekoälyalusta"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fi"><body>{children}</body></html>;
}
