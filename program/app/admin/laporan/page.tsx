
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api/axios";

type DataLaporan = {
  tahun: number;
  totalPengajuan: number;
  rekapStatus: {
    MENUNGGU: number;
    DIPROSES: number;
    SELESAI: number;
    PERLU_REVISI: number;
  };
  rekapBulanan: {
    bulan: number;
    total: number;
  }[];
  rekapLayanan: {
    namaLayanan: string;
    total: number;
  }[];
};

  type DataTahunan = {
    total: number;
    selesai: number;
    diproses: number;
    menunggu: number;
    perluRevisi: number;
    bulanan: number[];
    layanan: {
      name: string;
      total: number;
  }[];
};

const namaBulan = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];



const menuAdmin = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/permohonan", label: "Data Permohonan", icon: "📋" },
  { href: "/admin/masyarakat", label: "Data Masyarakat", icon: "👥" },
  { href: "/admin/layanan", label: "Kelola Layanan", icon: "📄" },
  { href: "/admin/laporan", label: "Laporan", icon: "📈" },
];

export default function AdminLaporanPage() {
  const [selectedYear, setSelectedYear] = useState("2027");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const tahunSekarang = new Date().getFullYear();
  const daftarTahun = Array.from(
    { length: 3 },
    (_, index) => tahunSekarang - index
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [data, setData] = useState<DataTahunan>({
    total: 0,
    selesai: 0,
    diproses: 0,
    menunggu: 0,
    perluRevisi: 0,
    bulanan: Array(12).fill(0),
    layanan: [],
  });

  useEffect(() => {
  const getLaporan = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.get("/admin/laporan", {
        params: {
          tahun: selectedYear,
        },
      });

      const hasil = response.data.data;

      setData({
        total: hasil.totalPengajuan,
        selesai: hasil.rekapStatus.SELESAI,
        diproses: hasil.rekapStatus.DIPROSES,
        menunggu: hasil.rekapStatus.MENUNGGU,
        perluRevisi: hasil.rekapStatus.PERLU_REVISI,
        bulanan: hasil.rekapBulanan.map(
          (item: { bulan: number; total: number }) => item.total
        ),
        layanan: hasil.rekapLayanan.map(
          (item: { namaLayanan: string; total: number }) => ({
            name: item.namaLayanan,
            total: item.total,
          })
        ),
      });
    } catch (error) {
        console.error("Get admin laporan error:", error);
        setError("Gagal memuat data laporan.");
      } finally {
        setLoading(false);
      }
  };

  getLaporan();
}, [selectedYear]);

  const statusData = [
    {
      name: "Selesai",
      total: data.selesai,
      color: "bg-green-500",
    },
    {
      name: "Sedang Diproses",
      total: data.diproses,
      color: "bg-blue-500",
    },
    {
      name: "Menunggu Verifikasi",
      total: data.menunggu,
      color: "bg-amber-500",
    },
    {
      name: "Perlu Revisi",
      total: data.perluRevisi,
      color: "bg-red-500",
    },
  ];

  const serviceData = data.layanan;
  const nilaiMaksimum = Math.max(...data.bulanan, 1);
  const nilaiLayananMaksimum = Math.max(
  ...data.layanan.map((item) => item.total),
  1
);

  const stats = [
    {
      title: "Total Permohonan",
      value: data.total,
      description: "Seluruh permohonan masuk",
      icon: "📄",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Permohonan Selesai",
      value: data.selesai,
      description: "Berhasil diselesaikan",
      icon: "✅",
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Sedang Diproses",
      value: data.diproses,
      description: "Dalam tahap pengerjaan",
      icon: "⏳",
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Menunggu Verifikasi",
      value: data.menunggu,
      description: "Belum diverifikasi admin",
      icon: "📥",
      color: "bg-amber-50 text-amber-600",
    },
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* OVERLAY SIDEBAR */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Tutup menu"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-slate-950 text-white transition-transform duration-300 md:w-64 md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-6">
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">
              E-SURAT DESA
            </h1>
            <p className="mt-1 text-xs text-slate-400">
              Panel Administrasi Desa
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg px-2 py-1 text-2xl text-slate-400 hover:bg-slate-800 md:hidden"
            aria-label="Tutup sidebar"
          >
            ×
          </button>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto p-4">
          <p className="mb-3 px-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            Menu Utama
          </p>

          {menuAdmin.map((menu) => (
            <Link
              key={menu.href}
              href={menu.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                menu.href === "/admin/laporan"
                  ? "bg-blue-600 font-semibold text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <span>{menu.icon}</span>
              {menu.label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-slate-800 p-4">
          <Link
            href="/"
            className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            ← Kembali ke Beranda
          </Link>
        </div>
      </aside>

      {/* KONTEN */}
      <section className="min-h-screen min-w-0 md:pl-64">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur sm:px-6 md:px-8 print:static">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-xl text-slate-700 hover:bg-slate-100 md:hidden print:hidden"
                aria-label="Buka menu"
              >
                ☰
              </button>

              <div className="min-w-0">
                <p className="text-xs text-slate-500 sm:text-sm">
                  Administrasi / Laporan
                </p>
                <h1 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
                  Laporan Permohonan
                </h1>
              </div>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row print:hidden">
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="form-input w-full sm:w-40"
              >
                {daftarTahun.map((tahun) => (
                  <option key={tahun} value={String(tahun)}>
                    Tahun {tahun}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handlePrint}
                className="btn-primary w-full sm:w-auto"
              >
                🖨️ Cetak Laporan
              </button>
            </div>
          </div>
        </header>

        <div className="space-y-6 p-4 sm:p-6 md:p-8 print:p-0">
          {/* JUDUL LAPORAN */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-blue-600">
                Ringkasan Statistik
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-slate-900 sm:text-2xl">
                Rekapitulasi Tahun {selectedYear}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Ikhtisar pelayanan administrasi desa.
              </p>
            </div>

            <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
              Data Aktual
            </span>
          </div>

          {loading && (
            <p className="text-sm text-slate-500">
              Memuat data laporan...
            </p>
          )}

          {error && (
            <p className="text-sm text-red-600">
              {error}
            </p>
          )}

          {/* STATISTIK */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-slate-500">
                    {item.title}
                  </p>
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl ${item.color}`}
                  >
                    {item.icon}
                  </div>
                </div>

                <h3 className="mt-4 text-3xl font-extrabold text-slate-900">
                  {item.value}
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {!loading && !error && data.total === 0 && (
            <p className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-500">
              Belum ada data permohonan untuk tahun {selectedYear}.
            </p>
          )}

          {/* GRAFIK BULANAN */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6">
              <h2 className="font-bold text-slate-900">
                Grafik Permohonan Bulanan
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Jumlah permohonan yang masuk setiap bulan pada tahun{" "}
                {selectedYear}.
              </p>
            </div>

            <div className="overflow-x-auto">
              <div className="flex h-64 min-w-[560px] items-end gap-3 border-b border-slate-200 pb-2 sm:gap-4">
                {data.bulanan.map((total, index) => (
                  <div
                    key={namaBulan[index]}
                    className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                  >
                    <span className="text-xs font-semibold text-slate-600">
                      {total}
                    </span>

                    <div
                      className="flex w-full max-w-12 items-end"
                      style={{ height: "75%" }}
                    >
                      <div
                        className="w-full rounded-t-lg bg-blue-500 transition-all hover:bg-blue-700"
                        style={{
                          height: `${(total / nilaiMaksimum) * 100}%`,
                        }}
                        title={`${total} permohonan`}
                      />
                    </div>

                    <span className="text-[10px] text-slate-500 sm:text-xs">
                      {namaBulan[index]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* DISTRIBUSI */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {/* LAYANAN */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="font-bold text-slate-900">
                Permohonan Berdasarkan Layanan
              </h2>
              <p className="mb-6 mt-1 text-sm text-slate-500">
                Distribusi permohonan untuk setiap jenis surat.
              </p>

              <div className="space-y-5">
                {serviceData.map((item) => (
                  <div key={item.name}>
                    <div className="mb-2 flex items-start justify-between gap-3">
                      <span className="text-sm leading-5 text-slate-600">
                        {item.name}
                      </span>
                      <span className="shrink-0 text-sm font-bold text-slate-800">
                        {item.total}
                      </span>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-blue-500 transition-all"
                        style={{
                          width: `${
                            (item.total / nilaiLayananMaksimum) * 100
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* STATUS */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="font-bold text-slate-900">
                Status Permohonan
              </h2>
              <p className="mb-6 mt-1 text-sm text-slate-500">
                Rekapitulasi status seluruh permohonan.
              </p>

              <div className="space-y-6">
                {statusData.map((item) => (
                  <div key={item.name}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-sm text-slate-600">
                        {item.name}
                      </span>
                      <span className="text-sm font-bold text-slate-800">
                        {item.total}
                      </span>
                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{
                          width: `${data.total > 0 ? (item.total / data.total) * 100 : 0}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-800">
                  Total keseluruhan: {data.total} permohonan
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Tahun pelaporan {selectedYear}.
                </p>
              </div>
            </section>
          </div>

          {/* CATATAN */}
          <section className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <div className="flex items-start gap-3">
              <span className="text-xl">ℹ️</span>
              <div>
                <h3 className="font-semibold text-blue-900">
                  Informasi Laporan
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-blue-800">
                  Laporan ini menampilkan data permohonan yang diambil
                  langsung dari database. Admin dapat memantau jumlah
                  permohonan, status pelayanan, dan distribusi layanan
                  berdasarkan tahun pelaporan.
                </p>
              </div>
            </div>
          </section>

          <footer className="border-t border-slate-200 pt-5 text-center text-xs text-slate-400">
            E-SURAT DESA © 2026
          </footer>
        </div>
      </section>

      {/* PENGATURAN CETAK */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 15mm;
          }

          body {
            background: white !important;
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }

          aside,
          header button,
          header select,
          header button,
          .print\\:hidden {
            display: none !important;
          }

          main {
            background: white !important;
          }

          section {
            break-inside: avoid;
          }

          .shadow-sm {
            box-shadow: none !important;
          }
        }
      `}</style>
    </main>
  );
}
