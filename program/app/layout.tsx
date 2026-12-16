
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "E-SURAT DESA | Pelayanan Administrasi Digital",
    template: "%s | E-SURAT DESA",
  },
  description:
    "E-SURAT DESA merupakan sistem pelayanan administrasi surat desa berbasis digital untuk mempermudah masyarakat dalam mengajukan dan memantau permohonan surat.",
  applicationName: "E-SURAT DESA",
  keywords: [
    "E-SURAT DESA",
    "Pelayanan Desa",
    "Surat Digital",
    "Administrasi Desa",
    "Pelayanan Publik",
  ],
  authors: [{ name: "Tim Pengembang E-SURAT DESA" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
