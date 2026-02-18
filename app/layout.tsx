import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prakruti Kids — Enriching Knowledge & Creativity | Preschool & Kindergarten",
  description:
    "Prakruti Kids is a nature-inspired preschool and kindergarten where children grow through play, creativity, and organic learning. Enroll your child today for a joyful early education experience.",
  keywords: [
    "preschool",
    "kindergarten",
    "nature-based learning",
    "Prakruti Kids",
    "early childhood education",
    "creative learning",
    "kids school",
  ],
  openGraph: {
    title: "Prakruti Kids — Enriching Knowledge & Creativity",
    description:
      "A nature-inspired preschool where children grow through play, creativity, and organic learning.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
