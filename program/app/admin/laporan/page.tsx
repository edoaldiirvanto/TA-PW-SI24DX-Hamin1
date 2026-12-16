
"use client";

import { useState } from "react";
import Link from "next/link";

const monthlyData = [
  { month: "Jan", total: 12 },
  { month: "Feb", total: 18 },
  { month: "Mar", total: 15 },
  { month: "Apr", total: 22 },
  { month: "Mei", total: 28 },
  { month: "Jun", total: 20 },
  { month: "Jul", total: 32 },
  { month: "Agu", total: 25 },
  { month: "Sep", total: 38 },
  { month: "Okt", total: 30 },
  { month: "Nov", total: 42 },
  { month: "Des", total: 35 },
];

const serviceData = [
  { name: "Surat Keterangan Tidak Mampu", total: 32, percentage: 80 },
  { name: "Surat Domisili", total: 26, percentage: 65 },
  { name: "Surat Keterangan Usaha", total: 24, percentage: 60 },
  { name: "Surat Pindah", total: 18, percentage: 45 },
  { name: "Surat Kelahiran", total: 16, percentage: 40 },
  { name: "Surat Kematian", total: 12, percentage: 30 },
];

const statusData = [
  { name: "Selesai", total: 86, color: "bg-green-500" },
  { name: "Sedang Diproses", total: 18, color: "bg-blue-500" },
  { name: "Menunggu Verifikasi", total: 24, color: "bg-amber-500" },
];

export default function AdminLaporanPage() {
  const [selectedYear, setSelectedYear] = useState("2026");

  const stats = [
    {
      title: "Total Permohonan",
      value: "128",
      description: "Seluruh permohonan masuk",
      icon: "📄",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Permohonan Selesai",
      value: "86",
      description: "Berhasil diselesaikan",
      icon: "✅",
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Sedang Diproses",
      value: "18",
      description: "Dalam tahap pengerjaan",
      icon: "⏳",
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Menunggu Verifikasi",
      value: "24",
      description: "Belum diverifikasi admin",
      icon: "📥",
      color: "bg-amber-50 text-amber-600",
    },
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      {/* SIDEBAR */}
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white md:flex md:flex-col">
        <div className="border-b border-slate-100 px-6 py-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl text-white">
              🏛️
            </div>
            <div>
              <h2 className="font-bold text-slate-900">E-SURAT DESA</h2>
              <p className="text-xs text-slate-500">Panel Administrasi</p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-6">
          <Link href="/admin" className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50">
            📊 Dashboard
          </Link>
          <Link href="/admin/permohonan" className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50">
            📋 Data Permohonan
          </Link>
          <Link href="/admin/masyarakat" className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50">
            👥 Data Masyarakat
          </Link>
          <Link href="/admin/layanan" className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50">
            🗂️ Kelola Layanan
          </Link>
          <Link href="/admin/laporan" className="block rounded-xl bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-700">
            📈 Laporan
          </Link>
        </nav>

        <div className="border-t border-slate-100 p-4">
          <Link href="/" className="block rounded-xl px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50">
            ↩ Kembali ke Beranda
          </Link>
        </div>
      </aside>

      {/* KONTEN UTAMA */}
      <main className="min-w-0 flex-1">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-5 md:px-8">
          <div>
            <p className="text-sm text-slate-500">Administrasi / Laporan</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              Laporan Permohonan
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
            >
              <option value="2026">Tahun 2026</option>
              <option value="2025">Tahun 2025</option>
              <option value="2024">Tahun 2024</option>
            </select>

            <button
              onClick={handlePrint}
              className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              🖨️ Cetak Laporan
            </button>
          </div>
        </header>

        <div className="space-y-6 p-5 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Ringkasan Statistik
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Ikhtisar pelayanan administrasi desa tahun {selectedYear}.
              </p>
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
              Data Simulasi
            </span>
          </div>

          {/* KARTU STATISTIK */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">{item.title}</p>
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${item.color}`}>
                    {item.icon}
                  </div>
                </div>
                <h3 className="mt-4 text-3xl font-bold text-slate-900">{item.value}</h3>
                <p className="mt-1 text-xs text-slate-500">{item.description}</p>
              </div>
            ))}
          </div>

          {/* GRAFIK PER BULAN */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
            <div className="mb-6">
              <h2 className="font-bold text-slate-900">Grafik Permohonan Bulanan</h2>
              <p className="mt-1 text-sm text-slate-500">
                Jumlah permohonan yang masuk setiap bulan.
              </p>
            </div>

            <div className="flex h-64 items-end gap-2 border-b border-slate-200 pb-2 sm:gap-4">
              {monthlyData.map((item) => (
                <div key={item.month} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
                  <span className="text-xs font-semibold text-slate-600">{item.total}</span>
                  <div
                    className="w-full max-w-12 rounded-t-lg bg-blue-500 transition-all hover:bg-blue-700"
                    style={{ height: `${(item.total / 45) * 75}%` }}
                    title={`${item.total} permohonan`}
                  />
                  <span className="text-[10px] text-slate-500 sm:text-xs">{item.month}</span>
                </div>
              ))}
            </div>
          </section>

          {/* DISTRIBUSI LAYANAN DAN STATUS */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
              <h2 className="font-bold text-slate-900">Permohonan Berdasarkan Layanan</h2>
              <p className="mb-6 mt-1 text-sm text-slate-500">
                Distribusi permohonan untuk setiap jenis surat.
              </p>

              <div className="space-y-5">
                {serviceData.map((item) => (
                  <div key={item.name}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-sm text-slate-600">{item.name}</span>
                      <span className="shrink-0 text-sm font-bold text-slate-800">{item.total}</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-blue-500"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
              <h2 className="font-bold text-slate-900">Status Permohonan</h2>
              <p className="mb-6 mt-1 text-sm text-slate-500">
                Rekapitulasi status seluruh permohonan.
              </p>

              <div className="space-y-6">
                {statusData.map((item) => (
                  <div key={item.name}>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm text-slate-600">{item.name}</span>
                      <span className="text-sm font-bold text-slate-800">{item.total}</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{ width: `${(item.total / 128) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-800">
                  Total keseluruhan: 128 permohonan
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Data rekapitulasi masih menggunakan data simulasi.
                </p>
              </div>
            </section>
          </div>

          {/* CATATAN */}
          <section className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <div className="flex gap-3">
              <span className="text-xl">ℹ️</span>
              <div>
                <h3 className="font-semibold text-blue-900">Informasi Laporan</h3>
                <p className="mt-1 text-sm leading-relaxed text-blue-800">
                  Laporan ini merupakan tampilan awal untuk membantu admin
                  memantau aktivitas pelayanan administrasi desa. Angka dan
                  grafik masih berupa data simulasi dan akan dihubungkan
                  dengan database pada tahap integrasi backend.
                </p>
              </div>
            </div>
          </section>

          <footer className="border-t border-slate-200 pt-5 text-center text-xs text-slate-400">
            E-SURAT DESA © 2026
          </footer>
        </div>
      </main>

      <style jsx global>{`
        @media print {
          aside,
          header button,
          header select {
            display: none !important;
          }

          main {
            width: 100% !important;
          }

          body {
            background: white !important;
          }

          section,
          .shadow-sm {
            break-inside: avoid;
          }
        }
      `}</style>
    </div>
  );
}
