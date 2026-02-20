import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DevOS — Alex Rivers",
  description: "Interactive developer portfolio — DevOS v1.0",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
