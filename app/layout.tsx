import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000");
  } catch {
    return new URL("http://localhost:3000");
  }
})();

const appName = "Centro de Comunicaciones";
const description = "Crea y envía notificaciones push y banners para la app de Logiztik Group.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: appName, template: `%s | ${appName}` },
  description,
  applicationName: appName,
  openGraph: { title: appName, description, siteName: appName, type: "website", locale: "es_ES" },
  twitter: { card: "summary_large_image", title: appName, description },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${poppins.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
