
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Layanan = {
  id: number;
  nama: string;
  deskripsi: string;
  estimasi: string;
  persyaratan: string;
  aktif: boolean;
};

const dataAwal: Layanan[] = [
  {
    id: 1,
    nama: "Surat Keterangan Pindah",
    deskripsi: "Layanan administrasi perpindahan penduduk.",
    estimasi: "1–2 Hari Kerja",
    persyaratan: "Fotokopi KTP, Kartu Keluarga, dan surat pengantar RT.",
    aktif: true,
  },
  {
    id: 2,
    nama: "Surat Keterangan Domisili",
    deskripsi: "Keterangan resmi tempat tinggal masyarakat.",
    estimasi: "1 Hari Kerja",
    persyaratan: "Fotokopi KTP, Kartu Keluarga, dan surat pengantar RT.",
    aktif: true,
  },
  {
    id: 3,
    nama: "Surat Keterangan Tidak Mampu",
    deskripsi: "Keterangan kondisi ekonomi masyarakat.",
    estimasi: "1–2 Hari Kerja",
    persyaratan: "Fotokopi KTP, Kartu Keluarga, dan surat pengantar RT.",
    aktif: true,
  },
  {
    id: 4,
    nama: "Surat Keterangan Usaha",
    deskripsi: "Keterangan kepemilikan kegiatan usaha.",
    estimasi: "1–2 Hari Kerja",
    persyaratan: "Fotokopi KTP, Kartu Keluarga, dan keterangan usaha.",
    aktif: true,
  },
  {
    id: 5,
    nama: "Surat Keterangan Kelahiran",
    deskripsi: "Keterangan peristiwa kelahiran.",
    estimasi: "1–2 Hari Kerja",
    persyaratan: "Fotokopi KTP orang tua dan surat keterangan kelahiran.",
    aktif: true,
  },
  {
    id: 6,
    nama: "Surat Keterangan Kematian",
    deskripsi: "Keterangan peristiwa kematian penduduk.",
    estimasi: "1–2 Hari Kerja",
    persyaratan: "Fotokopi KTP, Kartu Keluarga, dan surat keterangan kematian.",
    aktif: true,
  },
];

const menuAdmin = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
  { href: "/admin/permohonan", label: "Data Permohonan", icon: "📋" },
  { href: "/admin/masyarakat", label: "Data Masyarakat", icon: "👥" },
  { href: "/admin/layanan", label: "Kelola Layanan", icon: "📄" },
  { href: "/admin/laporan", label: "Laporan", icon: "📈" },
];

export default function KelolaLayananPage() {
  const [layanan, setLayanan] = useState(dataAwal);
  const [detail, setDetail] = useState<Layanan | null>(null);
  const [edit, setEdit] = useState<Layanan | null>(null);
  const [pesan, setPesan] = useState("");
  const [pencarian, setPencarian] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const hasilFilter = useMemo(() => {
    return layanan.filter((item) => {
      const cocokPencarian =
        item.nama.toLowerCase().includes(pencarian.toLowerCase()) ||
        item.deskripsi.toLowerCase().includes(pencarian.toLowerCase());

      const cocokStatus =
        filterStatus === "Semua" ||
        (filterStatus === "Aktif" && item.aktif) ||
        (filterStatus === "Nonaktif" && !item.aktif);

      return cocokPencarian && cocokStatus;
    });
  }, [layanan, pencarian, filterStatus]);

  const totalAktif = layanan.filter((item) => item.aktif).length;
  const totalNonaktif = layanan.filter((item) => !item.aktif).length;

  function ubahStatus(id: number) {
    setLayanan((sebelumnya) =>
      sebelumnya.map((item) =>
        item.id === id ? { ...item, aktif: !item.aktif } : item
      )
    );

    setPesan("Status layanan berhasil diperbarui dalam simulasi.");
  }

  function simpanPerubahan(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!edit) return;

    setLayanan((sebelumnya) =>
      sebelumnya.map((item) => (item.id === edit.id ? edit : item))
    );

    setEdit(null);
    setPesan("Informasi layanan berhasil diperbarui dalam simulasi.");
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* OVERLAY SIDEBAR MOBILE */}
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
            className="rounded-lg px-2 py-1 text-2xl text-slate-400 hover:bg-slate-800 hover:text-white md:hidden"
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
                menu.href === "/admin/layanan"
                  ? "bg-blue-600 font-semibold text-white shadow-lg shadow-blue-950/30"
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
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            ← Kembali ke Beranda
          </Link>
        </div>
      </aside>

      {/* KONTEN UTAMA */}
      <section className="min-h-screen min-w-0 md:pl-64">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur sm:px-6 md:px-8">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-xl text-slate-700 hover:bg-slate-100 md:hidden"
              aria-label="Buka menu"
            >
              ☰
            </button>

            <div>
              <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                Kelola Layanan
              </h2>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Atur informasi dan ketersediaan layanan administrasi desa.
              </p>
            </div>
          </div>
        </header>

        <div className="space-y-6 p-4 sm:p-6 md:p-8">
          {/* JUDUL */}
          <div>
            <p className="text-sm font-semibold text-blue-600">
              Administrasi / Kelola Layanan
            </p>
            <h3 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Daftar Layanan Surat
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Kelola informasi, persyaratan, estimasi waktu, dan ketersediaan
              layanan administrasi yang dapat diajukan masyarakat.
            </p>
          </div>

          {/* PESAN */}
          {pesan && (
            <div className="flex items-start justify-between gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
              <div className="flex gap-2">
                <span>✓</span>
                <p>{pesan}</p>
              </div>
              <button
                type="button"
                onClick={() => setPesan("")}
                className="font-bold"
                aria-label="Tutup pesan"
              >
                ×
              </button>
            </div>
          )}

          {/* STATISTIK */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">
                Total Layanan
              </p>
              <p className="mt-2 text-3xl font-extrabold text-slate-900">
                {layanan.length}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Seluruh jenis layanan
              </p>
            </div>

            <div className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">
                Layanan Aktif
              </p>
              <p className="mt-2 text-3xl font-extrabold text-green-600">
                {totalAktif}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Tersedia untuk masyarakat
              </p>
            </div>

            <div className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">
                Layanan Nonaktif
              </p>
              <p className="mt-2 text-3xl font-extrabold text-red-600">
                {totalNonaktif}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Tidak tersedia sementara
              </p>
            </div>
          </div>

          {/* PENCARIAN DAN FILTER */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h4 className="font-bold text-slate-900">
                  Pengaturan Daftar Layanan
                </h4>
                <p className="mt-1 text-sm text-slate-500">
                  Cari dan filter layanan berdasarkan status.
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
                <input
                  type="text"
                  value={pencarian}
                  onChange={(e) => setPencarian(e.target.value)}
                  placeholder="Cari nama layanan..."
                  className="form-input w-full sm:min-w-64"
                />

                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="form-input w-full sm:w-40"
                >
                  <option value="Semua">Semua Status</option>
                  <option value="Aktif">Aktif</option>
                  <option value="Nonaktif">Nonaktif</option>
                </select>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap justify-between gap-2 text-xs text-slate-500">
              <span>
                Menampilkan{" "}
                <strong className="text-slate-800">
                  {hasilFilter.length}
                </strong>{" "}
                dari {layanan.length} layanan
              </span>

              {(pencarian || filterStatus !== "Semua") && (
                <button
                  type="button"
                  onClick={() => {
                    setPencarian("");
                    setFilterStatus("Semua");
                  }}
                  className="font-semibold text-blue-600 hover:text-blue-800"
                >
                  Reset Filter
                </button>
              )}
            </div>
          </div>

          {/* KARTU LAYANAN */}
          {hasilFilter.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {hasilFilter.map((item) => (
                <div
                  key={item.id}
                  className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                      📄
                    </div>

                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                        item.aktif
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.aktif ? "Aktif" : "Nonaktif"}
                    </span>
                  </div>

                  <h4 className="mt-5 min-h-12 font-bold leading-6 text-slate-900">
                    {item.nama}
                  </h4>

                  <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">
                    {item.deskripsi}
                  </p>

                  <div className="mt-5 flex-1 border-t border-slate-100 pt-4">
                    <p className="text-xs font-medium text-slate-400">
                      Estimasi Proses
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-800">
                      {item.estimasi}
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDetail(item)}
                      className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      Detail
                    </button>

                    <button
                      type="button"
                      onClick={() => setEdit({ ...item })}
                      className="rounded-lg bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      Edit
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => ubahStatus(item.id)}
                    className={`mt-3 w-full rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                      item.aktif
                        ? "bg-red-50 text-red-700 hover:bg-red-100"
                        : "bg-green-50 text-green-700 hover:bg-green-100"
                    }`}
                  >
                    {item.aktif ? "Nonaktifkan Layanan" : "Aktifkan Layanan"}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center">
              <div className="text-4xl">🔍</div>
              <p className="mt-3 font-bold text-slate-800">
                Layanan tidak ditemukan
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Coba ubah kata kunci atau filter pencarian.
              </p>
              <button
                type="button"
                onClick={() => {
                  setPencarian("");
                  setFilterStatus("Semua");
                }}
                className="mt-4 text-sm font-semibold text-blue-600"
              >
                Reset Filter
              </button>
            </div>
          )}

          {/* CATATAN */}
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <div className="flex items-start gap-3">
              <span className="text-xl">ℹ️</span>
              <div>
                <p className="font-bold text-blue-900">
                  Informasi Pengelolaan Layanan
                </p>
                <p className="mt-1 text-sm leading-6 text-blue-800">
                  Perubahan informasi dan status layanan saat ini masih
                  menggunakan simulasi frontend. Persyaratan dan SOP perlu
                  disesuaikan dengan ketentuan desa yang menjadi lokasi
                  penerapan sistem.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MODAL DETAIL */}
      {detail && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setDetail(null)}
        >
          <div
            className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  Detail Layanan
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Informasi lengkap layanan surat
                </p>
              </div>

              <button
                type="button"
                onClick={() => setDetail(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-500 hover:bg-slate-200"
                aria-label="Tutup detail"
              >
                ×
              </button>
            </div>

            <div className="max-h-[65vh] space-y-5 overflow-y-auto p-6">
              <div>
                <p className="text-xs text-slate-400">Nama Layanan</p>
                <p className="mt-1 font-bold text-slate-900">
                  {detail.nama}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Deskripsi</p>
                <p className="mt-1 text-sm leading-6 text-slate-700">
                  {detail.deskripsi}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Persyaratan</p>
                <p className="mt-1 text-sm leading-6 text-slate-700">
                  {detail.persyaratan}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Estimasi Proses</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {detail.estimasi}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Status Layanan</p>
                <span
                  className={`mt-2 inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${
                    detail.aktif
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {detail.aktif ? "Aktif" : "Nonaktif"}
                </span>
              </div>
            </div>

            <div className="border-t border-slate-100 p-5">
              <button
                type="button"
                onClick={() => setDetail(null)}
                className="btn-primary w-full"
              >
                Tutup Detail
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL EDIT */}
      {edit && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setEdit(null)}
        >
          <form
            onSubmit={simpanPerubahan}
            onClick={(e) => e.stopPropagation()}
            className="my-auto w-full max-w-lg space-y-5 rounded-2xl bg-white p-5 shadow-2xl sm:p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  Edit Informasi Layanan
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Perbarui informasi layanan surat.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setEdit(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-500 hover:bg-slate-200"
                aria-label="Tutup edit"
              >
                ×
              </button>
            </div>

            <div className="max-h-[65vh] space-y-4 overflow-y-auto pr-1">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Nama Layanan
                </label>
                <input
                  required
                  value={edit.nama}
                  onChange={(e) =>
                    setEdit({ ...edit, nama: e.target.value })
                  }
                  className="form-input w-full"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Deskripsi
                </label>
                <textarea
                  required
                  rows={3}
                  value={edit.deskripsi}
                  onChange={(e) =>
                    setEdit({ ...edit, deskripsi: e.target.value })
                  }
                  className="form-input w-full"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Persyaratan
                </label>
                <textarea
                  required
                  rows={3}
                  value={edit.persyaratan}
                  onChange={(e) =>
                    setEdit({ ...edit, persyaratan: e.target.value })
                  }
                  className="form-input w-full"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Estimasi Proses
                </label>
                <input
                  required
                  value={edit.estimasi}
                  onChange={(e) =>
                    setEdit({ ...edit, estimasi: e.target.value })
                  }
                  className="form-input w-full"
                />
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setEdit(null)}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Batal
              </button>

              <button type="submit" className="btn-primary w-full">
                Simpan Perubahan
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
