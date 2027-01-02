
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import api from "@/lib/api/axios";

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
  { href: "/admin", label: "Dashboard"},
  { href: "/admin/permohonan", label: "Data Permohonan"},
  { href: "/admin/masyarakat", label: "Data Masyarakat"},
  { href: "/admin/layanan", label: "Kelola Layanan"},
  { href: "/admin/laporan", label: "Laporan"},
];

export default function AdminLaporanPage() {
  const [selectedYear, setSelectedYear] = useState("2027");
  const [sidebarOpen, setSidebarOpen] = useState(false);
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

  const router = useRouter();

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout admin error:", error);
      alert("Logout gagal. Silakan coba lagi.");
    }
  };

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
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Permohonan Selesai",
      value: data.selesai,
      description: "Berhasil diselesaikan",
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Sedang Diproses",
      value: data.diproses,
      description: "Dalam tahap pengerjaan",
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Menunggu Verifikasi",
      value: data.menunggu,
      description: "Belum diverifikasi admin",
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
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col daisy-bg-neutral daisy-text-neutral-content transition-transform duration-300 md:w-64 md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-base-300 px-6 py-6">
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">
              E-SURAT DESA
            </h1>
            <p className="mt-1 text-xs text-base-content/60">
              Panel Administrasi Desa
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg px-2 py-1 text-2xl text-base-content/60 hover:bg-base-300 hover:text-base-content md:hidden"
            aria-label="Tutup sidebar"
          >
            ×
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4">
          <ul className="daisy-menu w-full gap-2">
            <li className="daisy-menu-title">
              <span>Menu Utama</span>
            </li>

            {menuAdmin.map((menu) => (
              <li key={menu.href}>
                <Link
                  href={menu.href}
                  onClick={() => setSidebarOpen(false)}
                  className={
                    menu.href === "/admin/laporan"
                      ? "daisy-active"
                      : ""
                  }
                >
                  {menu.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-base-300 p-4">
        <div className="flex flex-col gap-2">
          <Link
            href="/"
            className="daisy-btn daisy-btn-ghost h-11 min-h-11 w-full justify-center text-slate-700 hover:bg-base-300 hover:text-slate-900"
          >
            Kembali ke Beranda
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="daisy-btn daisy-btn-error daisy-btn-outline h-11 min-h-11 w-full"
          >
            Keluar
          </button>
        </div>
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
                className="daisy-select daisy-select-bordered w-full sm:w-40"
              >
                <option value="2027">Tahun 2027</option>
                <option value="2026">Tahun 2026</option>
                <option value="2025">Tahun 2025</option>
                <option value="2024">Tahun 2024</option>
              </select>
              <button
                type="button"
                onClick={handlePrint}
                className="daisy-btn daisy-btn-primary w-full sm:w-auto"
              >
                Cetak Laporan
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
            </div>

            <span className="daisy-badge daisy-badge-success daisy-badge-outline">
              Data Aktual
            </span>
          </div>

          {loading && (
            <p className="flex items-center gap-2 text-sm text-slate-500">
              <span className="daisy-loading daisy-loading-spinner daisy-loading-sm"></span>
              Memuat data laporan...
            </p>
          )}

          {error && (
            <p className="daisy-alert daisy-alert-error text-sm">
              {error}
            </p>
          )}

          {/* STATISTIK */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.title}
                className="daisy-card rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-slate-500">
                    {item.title}
                  </p>
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl ${item.color}`}
                  >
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
            <p className=" daisy-alert text-sm bg-red-600 text-white">
              Belum ada data permohonan untuk tahun {selectedYear}.
            </p>
          )}

          {/* GRAFIK BULANAN */}
          <section className="daisy-card rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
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
            <section className="daisy-card rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <h2 className="font-bold text-slate-900">
                Permohonan Berdasarkan Layanan
              </h2>
              <p className="mb-6 mt-1 text-sm text-slate-500">
                Distribusi permohonan untuk setiap jenis surat.
              </p>

              <div className="space-y-5">
                {data.layanan.map((item) => (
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
            <section className="daisy-card rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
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
