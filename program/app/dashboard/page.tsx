
"use client";

import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";


const menuNavigasi = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/layanan", label: "Ajukan Surat" },
  { href: "/riwayat", label: "Riwayat Pengajuan" },
  { href: "/profil", label: "Profil Saya" },
];

export default function DashboardPage() {
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await axios.post("/api/auth/logout");
      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Gagal logout:", error);
      alert("Logout gagal. Silakan coba lagi.");
    }
  };

  const [namaMasyarakat, setNamaMasyarakat] = useState("Masyarakat");

  useEffect(() => {
    const ambilProfil = async () => {
      try {
        const response = await axios.get("/api/masyarakat/profil");

        if (response.data.success) {
          setNamaMasyarakat(response.data.data.nama);
        }
      } catch (error) {
        console.error("Gagal mengambil profil masyarakat:", error);
      }
    };

    ambilProfil();
  }, []);

  const inisialNama = namaMasyarakat
    .split(" ")
    .map((kata) => kata[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const [statistikData, setStatistikData] = useState({
    total: 0,
    dalamProses: 0,
    selesai: 0,
    perluPerbaikan: 0,
    });

  const [pengajuanTerbaru, setPengajuanTerbaru] = useState<
  {
    id: string;
    nomor: string;
    keperluan: string;
    status: string;
    createdAt: string;
    layanan: {
      nama: string;
    };
  }[]
>([]);

  useEffect(() => {
  const ambilPengajuan = async () => {
    try {
      const response = await axios.get("/api/pengajuan");

      if (response.data.success) {
        const data = response.data.data;
        setPengajuanTerbaru(data.slice(0, 3));

        setStatistikData({
          total: data.length,
          dalamProses: data.filter(
            (item: { status: string }) =>
              item.status === "MENUNGGU" ||
              item.status === "DIPROSES",
          ).length,
          selesai: data.filter(
            (item: { status: string }) => item.status === "SELESAI",
          ).length,
          perluPerbaikan: data.filter(
            (item: { status: string }) =>
              item.status === "PERLU_REVISI",
          ).length,
        });
      }
    } catch (error) {
      console.error("Gagal mengambil statistik pengajuan:", error);
    }
  };

  ambilPengajuan();
}, []);

    const statistik = [
    {
      label: "Total Pengajuan",
      jumlah: statistikData.total,
      keterangan: "Seluruh permohonan",
      warna: "bg-blue-50 text-blue-600",
    },
    {
      label: "Dalam Proses",
      jumlah: statistikData.dalamProses,
      keterangan: "Sedang diperiksa",
      warna: "bg-yellow-50 text-yellow-600",
    },
    {
      label: "Selesai",
      jumlah: statistikData.selesai,
      keterangan: "Surat telah diterbitkan",
      warna: "bg-green-50 text-green-600",
    },
    {
      label: "Perlu Perbaikan",
      jumlah: statistikData.perluPerbaikan,
      keterangan: "Periksa kembali dokumen",
      warna: "bg-red-50 text-red-600",
    },
  ];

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
        {/* LOGO */}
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

          {/* TOMBOL TUTUP MOBILE */}
          <button
            type="button"
            onClick={tutupSidebar}
            aria-label="Tutup sidebar"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xl text-slate-500 transition hover:bg-slate-100 lg:hidden"
          >
            ×
          </button>
        </div>

        {/* MENU SIDEBAR */}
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
                  item.href === "/dashboard"
                    ? "bg-blue-50 font-bold text-blue-700"
                    : "font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                }`}
              >
                <span className="truncate">{item.label}</span>
              </Link>
            ))}
          </nav>

          <p className="mb-4 mt-10 px-3 text-[10px] font-extrabold uppercase tracking-[2px] text-slate-400">
            Lainnya
          </p>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 font-semibold text-red-500 transition hover:bg-red-50"
        >
          Keluar
        </button>
        </div>

        {/* PROFIL SIDEBAR */}
        <div className="shrink-0 border-t border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-extrabold text-blue-700">
              {inisialNama}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-800">
                {namaMasyarakat}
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
              {/* TOMBOL HAMBURGER */}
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
                  Portal Masyarakat / Dashboard
                </p>
                <h2 className="mt-1 text-lg font-extrabold text-slate-900 sm:text-xl">
                  Dashboard
                </h2>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <button
                type="button"
                className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-lg text-slate-600 transition hover:bg-slate-50"
                aria-label="Notifikasi"
              >
                ♧
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
              </button>

              <div className="flex items-center gap-2 border-l border-slate-200 pl-3 sm:gap-3 sm:pl-4">
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-bold text-slate-800">
                    {namaMasyarakat}
                  </p>
                  <p className="text-xs text-slate-400">Masyarakat</p>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-extrabold text-blue-700">
                  {inisialNama}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* ISI DASHBOARD */}
        <div className="mx-auto w-full max-w-[1440px] p-4 sm:p-6 md:p-10">
          {/* SAPAAN */}
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-5 text-white sm:p-7 md:p-9">
            <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-24 right-24 h-48 w-48 rounded-full bg-indigo-400/10 blur-2xl" />

            <div className="relative max-w-2xl">
              <p className="text-sm font-medium text-blue-100">
                Selamat datang kembali,
              </p>
              <h1 className="mt-2 break-words text-2xl font-extrabold sm:text-3xl">
                Halo, {namaMasyarakat}!
              </h1>
              <p className="mt-3 text-sm leading-7 text-blue-100">
                Kelola kebutuhan administrasi desa Anda melalui E-SURAT DESA.
                Ajukan surat baru dan pantau perkembangannya dengan mudah.
              </p>

              <Link
                href="/layanan"
                className="mt-6 inline-flex max-w-full items-center justify-center rounded-xl bg-blue-800 px-5 py-3 text-center text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                + Buat Pengajuan Baru
              </Link>
            </div>
          </section>

          {/* STATISTIK */}
          <section className="mt-8 sm:mt-9">
            <div className="mb-5">
              <h2 className="text-lg font-extrabold text-slate-900">
                Ringkasan Pengajuan
              </h2>
              <p className="mt-1 text-sm leading-6 text-slate-500">
                Informasi status seluruh permohonan surat Anda.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {statistik.map((item) => (
                <div
                  key={item.label}
                  className="min-w-0 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex min-w-0 items-center justify-between gap-3">
                    <p className="min-w-0 text-sm font-semibold text-slate-500">
                      {item.label}
                    </p>
                    </div>
                  <h3 className="mt-5 text-3xl font-extrabold text-slate-900">
                    {item.jumlah}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {item.keterangan}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* PENGAJUAN TERBARU */}
          <section className="mt-8 min-w-0 overflow-hidden rounded-2xl border border-slate-100 bg-white sm:mt-10">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:p-6">
              <div className="min-w-0">
                <h2 className="font-extrabold text-slate-900">
                  Pengajuan Terbaru
                </h2>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  Daftar permohonan surat terakhir.
                </p>
              </div>

              <Link
                href="/riwayat"
                className="w-fit shrink-0 text-sm font-bold text-blue-600 transition hover:text-blue-700"
              >
                Lihat Semua →
              </Link>
            </div>

            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead className="bg-slate-50 text-xs text-slate-500">
                  <tr>
                    <th className="whitespace-nowrap px-6 py-4 font-bold">
                      Nomor Pengajuan
                    </th>
                    <th className="whitespace-nowrap px-6 py-4 font-bold">
                      Jenis Layanan
                    </th>
                    <th className="whitespace-nowrap px-6 py-4 font-bold">
                      Tanggal
                    </th>
                    <th className="whitespace-nowrap px-6 py-4 font-bold">
                      Status
                    </th>
                  </tr>
                </thead>

            <tbody className="divide-y divide-slate-100">
                {pengajuanTerbaru.length > 0 ? (
                  pengajuanTerbaru.map((item) => (
                    <tr
                      key={item.id}
                      className="text-sm transition hover:bg-slate-50/70"
                    >
                      <td className="whitespace-nowrap px-6 py-5 font-bold text-slate-700">
                        {item.nomor}
                      </td>
                      <td className="whitespace-nowrap px-6 py-5 text-slate-600">
                        {item.layanan.nama}
                      </td>
                      <td className="whitespace-nowrap px-6 py-5 text-slate-500">
                        {new Intl.DateTimeFormat("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        }).format(new Date(item.createdAt))}
                      </td>
                      <td className="whitespace-nowrap px-6 py-5">
                        <span
                          className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${
                            item.status === "SELESAI"
                              ? "bg-green-50 text-green-700"
                              : item.status === "PERLU_REVISI"
                                ? "bg-red-50 text-red-700"
                                : "bg-yellow-50 text-yellow-700"
                          }`}
                        >
                          {item.status === "MENUNGGU"
                            ? "Menunggu"
                            : item.status === "DIPROSES"
                              ? "Diproses"
                              : item.status === "SELESAI"
                                ? "Selesai"
                                : "Perlu Perbaikan"}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-6 py-8 text-center text-sm text-slate-400"
                    >
                      Belum ada pengajuan.
                    </td>
                  </tr>
                )}
              </tbody>
              </table>
            </div>

            <div className="border-t border-slate-100 px-5 py-3 text-center sm:hidden">
              <p className="text-xs text-slate-400">
                Geser tabel ke samping untuk melihat seluruh informasi.
              </p>
            </div>
          </section>

          {/* INFORMASI */}
          <section className="mt-8 grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2">
            <div className="min-w-0 rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="shrink-0 text-2xl">💡</span>
                <h3 className="font-extrabold text-blue-900">
                  Informasi Pelayanan
                </h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-blue-800">
                Pastikan seluruh dokumen persyaratan telah disiapkan sebelum
                mengajukan permohonan surat.
              </p>
            </div>

            <div className="min-w-0 rounded-2xl border border-green-100 bg-green-50 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="shrink-0 text-2xl">🔒</span>
                <h3 className="font-extrabold text-green-900">
                  Keamanan Data
                </h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-green-800">
                Gunakan akun pribadi dan jaga kerahasiaan informasi login
                Anda saat menggunakan layanan.
              </p>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="mt-10 border-t border-slate-200 py-6 text-center text-xs leading-6 text-slate-400">
            © 2026 E-SURAT DESA. Seluruh hak cipta dilindungi.
          </footer>
        </div>
      </div>
    </main>
  );
}
