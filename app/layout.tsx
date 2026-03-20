import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Choice",
  description: "A website with various options",
  authors: [{
    name: "HyunGyeong",
    url: "https://choice-24u.pages.dev"
  }],
  openGraph: {
    title: "Choice",
    description: "A website with various options",
    url: "https://choice-24u.pages.dev"
  },
  twitter: {
    title: "Choice",
    description: "A website with various options",
    site: "https://choice-24u.pages.dev"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
