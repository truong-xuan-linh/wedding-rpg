import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Level Up: Eternal Quest 💍 Hạnh & Minh",
  description:
    "Bạn được mời tham dự lễ kết hôn của Lê Thị Hạnh & Nguyễn Văn Minh - 15/06/2025 tại Diamond Palace, TP.HCM. Một thiệp cưới theo phong cách RPG độc đáo!",
  keywords: [
    "wedding",
    "thiệp cưới",
    "Hạnh Minh",
    "RPG wedding",
    "pixel art wedding",
    "Diamond Palace",
  ],
  authors: [{ name: "l'amour" }],
  openGraph: {
    title: "Level Up: Eternal Quest 💍 Hạnh & Minh",
    description:
      "Lễ kết hôn của Lê Thị Hạnh & Nguyễn Văn Minh - 15/06/2025",
    type: "website",
    locale: "vi_VN",
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>💍</text></svg>",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="scanlines">
        <div className="stars-bg" />
        {children}
      </body>
    </html>
  );
}
