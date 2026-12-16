
"use client";

import Link from "next/link";
import { useState } from "react";

const layanan = [
  {
    nomor: "01",
    nama: "Surat Keterangan Pindah",
    deskripsi: "Surat pengantar keterangan perpindahan penduduk dari desa ke wilayah tujuan.",
    icon: "🏠",
    estimasi: "1–2 Hari Kerja",
  },
  {
    nomor: "02",
    nama: "Surat Keterangan Domisili",
    deskripsi: "Surat keterangan resmi yang menerangkan tempat tinggal seseorang.",
    icon: "📍",
    estimasi: "1 Hari Kerja",
  },
  {
    nomor: "03",
    nama: "Surat Keterangan Tidak Mampu",
    deskripsi: "Surat keterangan kondisi ekonomi untuk keperluan administrasi tertentu.",
    icon: "📄",
    estimasi: "1–2 Hari Kerja",
  },
  {
    nomor: "04",
    nama: "Surat Keterangan Usaha",
    deskripsi: "Surat keterangan yang menerangkan bahwa warga memiliki kegiatan usaha.",
    icon: "🏪",
    estimasi: "1–2 Hari Kerja",
  },
  {
    nomor: "05",
    nama: "Surat Keterangan Kelahiran",
    deskripsi: "Surat keterangan mengenai peristiwa kelahiran untuk keperluan administrasi.",
    icon: "👶",
    estimasi: "1–2 Hari Kerja",
  },
  {
    nomor: "06",
    nama: "Surat Keterangan Kematian",
    deskripsi: "Surat keterangan mengenai peristiwa kematian penduduk.",
    icon: "🕊️",
    estimasi: "1–2 Hari Kerja",
  },
];

const menuNavigasi = [
  { href: "/dashboard", icon: "▦", label: "Dashboard" },
  { href: "/layanan", icon: "📋", label: "Ajukan Surat" },
  { href: "/riwayat", icon: "🕘", label: "Riwayat Pengajuan" },
  { href: "/profil", icon: "👤", label: "Profil Saya" },
];

export default function LayananPage() {
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);

  const tutupSidebar = () => setSidebarTerbuka(false);

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50">
      {/* OVERLAY SIDEBAR MOBILE */}
      {sidebarTerbuka && (
        <button
          type="button"
          aria-label="Tutup menu"
          onClick={tutupSidebar}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-100 bg-white shadow-xl transition-transform duration-300 ease-in-out lg:translate-x-0 lg:shadow-none ${
          sidebarTerbuka ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-slate-100 px-6">
          <Link
            href="/"
            onClick={tutupSidebar}
            className="flex min-w-0 items-center gap-3"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-xl text-white">
              🏛️
            </div>
            <div className="min-w-0">
              <h1 className="font-extrabold text-slate-900">E-SURAT DESA</h1>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                Masyarakat
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={tutupSidebar}
            aria-label="Tutup sidebar"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xl text-slate-500 transition hover:bg-slate-100 lg:hidden"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-7">
          <p className="mb-4 px-3 text-[10px] font-extrabold uppercase tracking-[2px] text-slate-400">
            Menu Utama
          </p>

          <nav className="space-y-2">
            {menuNavigasi.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={tutupSidebar}
                className={`flex min-w-0 items-center gap-3 rounded-xl px-4 py-3 transition ${
                  item.href === "/layanan"
                    ? "bg-blue-50 font-bold text-blue-700"
                    : "font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                }`}
              >
                <span className="shrink-0">{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </Link>
            ))}
          </nav>

          <p className="mb-4 mt-10 px-3 text-[10px] font-extrabold uppercase tracking-[2px] text-slate-400">
            Lainnya
          </p>

          <Link
            href="/"
            onClick={tutupSidebar}
            className="flex items-center gap-3 rounded-xl px-4 py-3 font-semibold text-red-500 transition hover:bg-red-50"
          >
            <span>↪</span>
            Keluar
          </Link>
        </div>

        <div className="shrink-0 border-t border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-extrabold text-blue-700">
              JD
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-800">
                John Doe
              </p>
              <p className="text-xs text-slate-400">Masyarakat</p>
            </div>
          </div>
        </div>
      </aside>

      {/* KONTEN UTAMA */}
      <div className="min-h-screen min-w-0 lg:ml-64">
        {/* HEADER */}
        <header className="sticky top-0 z-30 border-b border-slate-100 bg-white">
          <div className="flex min-h-[76px] items-center justify-between gap-3 px-4 py-4 sm:px-6 md:px-10">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarTerbuka(true)}
                aria-label="Buka menu navigasi"
                aria-expanded={sidebarTerbuka}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-xl text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 lg:hidden"
              >
                ☰
              </button>

              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-400">
                  Portal Masyarakat / Layanan
                </p>
                <h2 className="mt-1 text-lg font-extrabold text-slate-900 sm:text-xl">
                  Katalog Layanan
                </h2>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 border-l border-slate-200 pl-3 sm:gap-3 sm:pl-4">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-bold text-slate-800">John Doe</p>
                <p className="text-xs text-slate-400">Masyarakat</p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-extrabold text-blue-700">
                JD
              </div>
            </div>
          </div>
        </header>

        {/* ISI HALAMAN */}
        <div className="mx-auto w-full max-w-[1440px] p-4 sm:p-6 md:p-10">
          {/* JUDUL */}
          <section className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white sm:p-8 md:p-10">
            <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-24 right-40 h-48 w-48 rounded-full bg-indigo-300/10 blur-2xl" />

            <div className="relative max-w-2xl">
              <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-100">
                Layanan Administrasi
              </span>

              <h1 className="mt-4 text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl">
                Katalog Layanan Surat
              </h1>

              <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
                Temukan layanan administrasi desa yang Anda butuhkan.
                Pilih jenis surat, lengkapi persyaratan, dan ajukan
                permohonan secara online melalui E-SURAT DESA.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-blue-100 sm:text-sm">
                <span className="rounded-lg bg-white/10 px-3 py-2">
                  📋 6 Jenis Layanan
                </span>
                <span className="rounded-lg bg-white/10 px-3 py-2">
                  💻 Pengajuan Online
                </span>
              </div>
            </div>
          </section>

          {/* DAFTAR LAYANAN */}
          <section>
            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Pilih Jenis Layanan
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Pilih layanan sesuai kebutuhan administrasi Anda.
                </p>
              </div>

              <span className="w-fit rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700">
                6 Layanan Tersedia
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {layanan.map((item) => (
                <article
                  key={item.nomor}
                  className="group flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-3xl transition group-hover:bg-blue-100">
                      {item.icon}
                    </div>

                    <span className="rounded-lg bg-slate-50 px-3 py-1.5 text-xs font-extrabold tracking-wider text-slate-400">
                      {item.nomor}
                    </span>
                  </div>

                  <div className="mt-5 flex-1">
                    <h2 className="text-lg font-extrabold leading-7 text-slate-900">
                      {item.nama}
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-slate-500">
                      {item.deskripsi}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <p className="text-xs font-medium text-slate-400">
                      Estimasi proses
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-blue-600">◷</span>
                      <p className="text-sm font-bold text-slate-700">
                        {item.estimasi}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/pengajuan?layanan=${encodeURIComponent(item.nama)}`}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3.5 text-sm font-bold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100"
                  >
                    Ajukan Surat
                    <span className="transition group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          </section>

          {/* INFORMASI PERSYARATAN */}
          <section className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:mt-10 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-xl">
                ℹ️
              </div>

              <div className="min-w-0">
                <h3 className="font-extrabold text-blue-900">
                  Informasi Persyaratan
                </h3>
                <p className="mt-2 text-sm leading-7 text-blue-800">
                  Persyaratan administrasi dapat berbeda sesuai ketentuan
                  desa. Informasi pada aplikasi ini masih berupa simulasi
                  dan perlu disesuaikan dengan SOP desa yang menjadi lokasi
                  penerapan.
                </p>
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="mt-10 border-t border-slate-200 py-6 text-center text-xs leading-6 text-slate-400">
            © 2026 E-SURAT DESA. Sistem Pelayanan Administrasi Desa.
          </footer>
        </div>
      </div>
    </main>
  );
}
