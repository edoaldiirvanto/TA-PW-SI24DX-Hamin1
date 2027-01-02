
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import api from "@/lib/api/axios";

type Layanan = {
  id: string;
  nama: string;
  deskripsi: string;
  estimasi: string;
  persyaratan: string;
  aktif: boolean;
};



const menuAdmin = [
  { href: "/admin", label: "Dashboard"},
  { href: "/admin/permohonan", label: "Data Permohonan"},
  { href: "/admin/masyarakat", label: "Data Masyarakat"},
  { href: "/admin/layanan", label: "Kelola Layanan"},
  { href: "/admin/laporan", label: "Laporan"},
];

export default function KelolaLayananPage() {
  const [layanan, setLayanan] = useState<Layanan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [detail, setDetail] = useState<Layanan | null>(null);
  const [edit, setEdit] = useState<Layanan | null>(null);
  const [tambah, setTambah] = useState(false);
  const [formTambah, setFormTambah] = useState({
    nama: "",
    deskripsi: "",
    estimasi: "",
    persyaratan: "",
  });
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

  useEffect(() => {
    const getLayanan = async () => {
      try {
        const response = await api.get("/admin/layanan");

        setLayanan(response.data.data);
      } catch (error) {
        console.error("Get admin layanan error:", error);
        setError("Gagal memuat data layanan.");
      } finally {
        setLoading(false);
      }
    };

    getLayanan();
  }, []);

  const totalAktif = layanan.filter((item) => item.aktif).length;
  const totalNonaktif = layanan.filter((item) => !item.aktif).length;

  async function ubahStatus(id: string) {
    const layananDipilih = layanan.find((item) => item.id === id);

    if (!layananDipilih) {
      return;
    }

    try {
      const response = await api.patch(`/admin/layanan/${id}`, {
        aktif: !layananDipilih.aktif,
      });

      setLayanan((sebelumnya) =>
        sebelumnya.map((item) =>
          item.id === id
            ? { ...item, aktif: response.data.data.aktif }
            : item
        )
      );

      setPesan(response.data.message);
    } catch (error) {
      console.error("Update status layanan error:", error);
      setPesan("Gagal memperbarui status layanan.");
    }
  }

  async function hapusLayanan(id: string) {
  const layananDipilih = layanan.find((item) => item.id === id);

  if (!layananDipilih) {
    return;
  }

  const konfirmasi = window.confirm(
    `Apakah kamu yakin ingin menghapus layanan "${layananDipilih.nama}"?`
  );

  if (!konfirmasi) {
    return;
  }

  try {
    const response = await api.delete(`/admin/layanan/${id}`);

    if (response.data.dihapusPermanen) {
      setLayanan((sebelumnya) =>
        sebelumnya.filter((item) => item.id !== id)
      );
    } else {
      setLayanan((sebelumnya) =>
        sebelumnya.map((item) =>
          item.id === id ? response.data.data : item
        )
      );
    }

    setPesan(response.data.message);
  } catch (error) {
    console.error("Delete admin layanan error:", error);
    setPesan("Gagal menghapus layanan.");
  }
}

  async function simpanPerubahan(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  if (!edit) return;

  try {
    const response = await api.patch(
      `/admin/layanan/${edit.id}`,
      {
        nama: edit.nama,
        deskripsi: edit.deskripsi,
        estimasi: edit.estimasi,
        persyaratan: edit.persyaratan,
      }
    );

    setLayanan((sebelumnya) =>
      sebelumnya.map((item) =>
        item.id === edit.id ? response.data.data : item
      )
    );

    setEdit(null);
    setPesan(response.data.message);
  } catch (error) {
    console.error("Update admin layanan error:", error);
    setPesan("Gagal memperbarui informasi layanan.");
  }
}
  async function handleLogout() {
    try {
      await api.post("/auth/logout");
      window.location.href = "/login";
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

async function simpanLayananBaru(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  try {
    const response = await api.post("/admin/layanan", formTambah);

    setLayanan((sebelumnya) => [
      response.data.data,
      ...sebelumnya,
    ]);

    setTambah(false);
    setFormTambah({
      nama: "",
      deskripsi: "",
      estimasi: "",
      persyaratan: "",
    });

    setPesan(response.data.message);
  } catch (error) {
    console.error("Create admin layanan error:", error);
    setPesan("Gagal menambahkan layanan baru.");
  }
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
              {menu.label}
            </Link>
          ))}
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
            <button
              type="button"
              onClick={() => setTambah(true)}
              className="mt-5 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              + Tambah Layanan
            </button>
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
            <div className="daisy-card border border-base-300 bg-base-100 shadow-sm">
              <div className="daisy-card-body p-5">
                <p className="text-sm text-base-content/60">
                  Total Layanan
                </p>
                <h3 className="text-3xl font-bold">
                  {layanan.length}
                </h3>
                <p className="text-xs text-base-content/50">
                  Seluruh jenis layanan
                </p>
              </div>
            </div>

            <div className="daisy-card border border-base-300 bg-base-100 shadow-sm">
              <div className="daisy-card-body p-5">
                <p className="text-sm text-base-content/60">
                  Layanan Aktif
                </p>
                <h3 className="text-3xl font-bold text-success">
                  {totalAktif}
                </h3>
                <p className="text-xs text-base-content/50">
                  Tersedia untuk masyarakat
                </p>
              </div>
            </div>

            <div className="daisy-card border border-base-300 bg-base-100 shadow-sm">
              <div className="daisy-card-body p-5">
                <p className="text-sm text-base-content/60">
                  Layanan Nonaktif
                </p>
                <h3 className="text-3xl font-bold text-error">
                  {totalNonaktif}
                </h3>
                <p className="text-xs text-base-content/50">
                  Tidak tersedia sementara
                </p>
              </div>
            </div>
          </div>

                    {/* PENCARIAN DAN FILTER */}
          <div className="daisy-card border border-base-300 bg-base-100 shadow-sm">
            <div className="daisy-card-body p-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h4 className="font-bold">
                    Pengaturan Daftar Layanan
                  </h4>
                  <p className="text-sm text-base-content/60">
                    Cari dan filter layanan berdasarkan status.
                  </p>
                </div>

                <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
                  <input
                    type="text"
                    value={pencarian}
                    onChange={(e) => setPencarian(e.target.value)}
                    placeholder="Cari nama layanan..."
                    className="daisy-input daisy-input-bordered w-full sm:min-w-64"
                  />

                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="daisy-select daisy-select-bordered w-full sm:w-40"
                  >
                    <option value="Semua">Semua Status</option>
                    <option value="Aktif">Aktif</option>
                    <option value="Nonaktif">Nonaktif</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap justify-between gap-2 text-xs text-base-content/60">
                <span>
                  Menampilkan{" "}
                  <strong>{hasilFilter.length}</strong> dari {layanan.length} layanan
                </span>

                {(pencarian || filterStatus !== "Semua") && (
                  <button
                    type="button"
                    onClick={() => {
                      setPencarian("");
                      setFilterStatus("Semua");
                    }}
                    className="daisy-btn daisy-btn-ghost daisy-btn-xs text-primary"
                  >
                    Reset Filter
                  </button>
                )}
              </div>
            </div>
          </div>

                    {/* KARTU LAYANAN */}
          {hasilFilter.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {hasilFilter.map((item) => (
                <div
                  key={item.id}
                  className="daisy-card border border-base-300 bg-base-100 shadow-sm"
                >
                  <div className="daisy-card-body p-5">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold">{item.nama}</h4>

                      <span
                        className={`daisy-badge ${
                          item.aktif ? "daisy-badge-success" : "daisy-badge-error"
                        }`}
                      >
                        {item.aktif ? "Aktif" : "Nonaktif"}
                      </span>
                    </div>

                    <p className="text-sm text-base-content/60">
                      {item.deskripsi}
                    </p>

                    <div className="border-t border-base-300 pt-3">
                      <p className="text-xs text-base-content/50">
                        Estimasi Proses
                      </p>
                      <p className="text-sm font-semibold">
                        {item.estimasi}
                      </p>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setDetail(item)}
                        className="daisy-btn daisy-btn-outline daisy-btn-sm"
                      >
                        Detail
                      </button>

                      <button
                        type="button"
                        onClick={() => setEdit({ ...item })}
                        className="daisy-btn daisy-btn-info daisy-btn-sm"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => hapusLayanan(item.id)}
                        className="daisy-btn daisy-btn-sm bg-red-500 text-white hover:bg-red-600 border-red-500"
                      >
                        Hapus
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => ubahStatus(item.id)}
                      className={`daisy-btn daisy-btn-error mt-2 w-full ${
                        item.aktif ? "daisy-btn-warning" : "daisy-btn-success"
                      }`}
                    >
                      {item.aktif
                        ? "Nonaktifkan Layanan"
                        : "Aktifkan Layanan"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="daisy-card border border-base-300 bg-base-100">
              <div className="daisy-card-body items-center py-10 text-center">
                <p className="font-bold">Layanan tidak ditemukan</p>
                <p className="text-sm text-base-content/60">
                  Coba ubah kata kunci atau filter pencarian.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPencarian("");
                    setFilterStatus("Semua");
                  }}
                  className="daisy-btn daisy-btn-primary daisy-btn-sm"
                >
                  Reset Filter
                </button>
              </div>
            </div>
          )}

                    {/* CATATAN */}
          <div className="daisy-alert border border-info/30 bg-info/10 text-info">
            <div>
              <p className="font-bold">
                Informasi Pengelolaan Layanan
              </p>
              <p className="text-sm">
                Informasi dan status layanan dikelola melalui sistem dan
                disimpan ke database. Pastikan persyaratan dan SOP layanan
                disesuaikan dengan ketentuan administrasi desa.
              </p>
            </div>
          </div>
        </div>
      </section>

            {/* MODAL TAMBAH */}
      {tambah && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
          onClick={() => setTambah(false)}
        >
          <form
            onSubmit={simpanLayananBaru}
            onClick={(e) => e.stopPropagation()}
            className="daisy-card w-full max-w-lg bg-base-100 shadow-xl"
          >
            <div className="daisy-card-body">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold">
                    Tambah Layanan Baru
                  </h3>
                  <p className="text-sm text-base-content/60">
                    Masukkan informasi layanan administrasi desa.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setTambah(false)}
                  className="daisy-btn daisy-btn-ghost daisy-btn-sm"
                >
                  ✕
                </button>
              </div>

              <div className="max-h-[65vh] space-y-4 overflow-y-auto">
                <div>
                  <label className="mb-1 block text-sm font-semibold">
                    Nama Layanan
                  </label>
                  <input
                    required
                    maxLength={150}
                    value={formTambah.nama}
                    onChange={(e) =>
                      setFormTambah({ ...formTambah, nama: e.target.value })
                    }
                    className="daisy-input daisy-input-bordered w-full"
                    placeholder="Masukkan nama layanan"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-semibold">
                    Deskripsi
                  </label>
                  <textarea
                    required
                    maxLength={5000}
                    rows={3}
                    value={formTambah.deskripsi}
                    onChange={(e) =>
                      setFormTambah({ ...formTambah, deskripsi: e.target.value })
                    }
                    className="daisy-textarea daisy-textarea-bordered w-full"
                    placeholder="Masukkan deskripsi layanan"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-semibold">
                    Persyaratan
                  </label>
                  <textarea
                    required
                    maxLength={5000}
                    rows={3}
                    value={formTambah.persyaratan}
                    onChange={(e) =>
                      setFormTambah({ ...formTambah, persyaratan: e.target.value })
                    }
                    className="daisy-textarea daisy-textarea-bordered w-full"
                    placeholder="Masukkan persyaratan layanan"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-semibold">
                    Estimasi Proses
                  </label>
                  <input
                    required
                    maxLength={100}
                    value={formTambah.estimasi}
                    onChange={(e) =>
                      setFormTambah({ ...formTambah, estimasi: e.target.value })
                    }
                    className="daisy-input daisy-input-bordered w-full"
                    placeholder="Contoh: 1-2 Hari Kerja"
                  />
                </div>
              </div>

              <div className="daisy-card-actions justify-end">
                <button
                  type="button"
                  onClick={() => setTambah(false)}
                  className="daisy-btn daisy-btn-ghost"
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="daisy-btn daisy-btn-primary"
                >
                  Simpan Layanan
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
            {/* MODAL DETAIL */}
      {detail && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
          onClick={() => setDetail(null)}
        >
          <div
            className="daisy-card w-full max-w-lg bg-base-100 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="daisy-card-body">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold">
                    Detail Layanan
                  </h3>
                  <p className="text-sm text-base-content/60">
                    Informasi lengkap layanan surat
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setDetail(null)}
                  className="daisy-btn daisy-btn-ghost daisy-btn-sm"
                >
                  ✕
                </button>
              </div>

              <div className="max-h-[65vh] space-y-5 overflow-y-auto">
                <div>
                  <p className="text-xs text-base-content/50">
                    Nama Layanan
                  </p>
                  <p className="font-bold">{detail.nama}</p>
                </div>

                <div>
                  <p className="text-xs text-base-content/50">
                    Deskripsi
                  </p>
                  <p className="text-sm">{detail.deskripsi}</p>
                </div>

                <div>
                  <p className="text-xs text-base-content/50">
                    Persyaratan
                  </p>
                  <p className="text-sm">{detail.persyaratan}</p>
                </div>

                <div>
                  <p className="text-xs text-base-content/50">
                    Estimasi Proses
                  </p>
                  <p className="font-semibold">{detail.estimasi}</p>
                </div>

                <div>
                  <p className="mb-2 text-xs text-base-content/50">
                    Status Layanan
                  </p>
                  <span
                    className={`daisy-badge ${
                      detail.aktif
                        ? "daisy-badge-success"
                        : "daisy-badge-error"
                    }`}
                  >
                    {detail.aktif ? "Aktif" : "Nonaktif"}
                  </span>
                </div>
              </div>

              <div className="daisy-card-actions justify-end">
                <button
                  type="button"
                  onClick={() => setDetail(null)}
                  className="daisy-btn daisy-btn-primary w-full"
                >
                  Tutup Detail
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

            {/* MODAL EDIT */}
      {edit && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
          onClick={() => setEdit(null)}
        >
          <form
            onSubmit={simpanPerubahan}
            onClick={(e) => e.stopPropagation()}
            className="daisy-card w-full max-w-lg bg-base-100 shadow-xl"
          >
            <div className="daisy-card-body">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold">
                    Edit Informasi Layanan
                  </h3>
                  <p className="text-sm text-base-content/60">
                    Perbarui informasi layanan surat.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setEdit(null)}
                  className="daisy-btn daisy-btn-ghost daisy-btn-sm"
                >
                  ✕
                </button>
              </div>

              <div className="max-h-[65vh] space-y-4 overflow-y-auto">
                <div>
                  <label className="mb-1 block text-sm font-semibold">
                    Nama Layanan
                  </label>
                  <input
                    required
                    value={edit.nama}
                    onChange={(e) =>
                      setEdit({ ...edit, nama: e.target.value })
                    }
                    className="daisy-input daisy-input-bordered w-full"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-semibold">
                    Deskripsi
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={edit.deskripsi}
                    onChange={(e) =>
                      setEdit({ ...edit, deskripsi: e.target.value })
                    }
                    className="daisy-textarea daisy-textarea-bordered w-full"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-semibold">
                    Persyaratan
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={edit.persyaratan}
                    onChange={(e) =>
                      setEdit({ ...edit, persyaratan: e.target.value })
                    }
                    className="daisy-textarea daisy-textarea-bordered w-full"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-semibold">
                    Estimasi Proses
                  </label>
                  <input
                    required
                    value={edit.estimasi}
                    onChange={(e) =>
                      setEdit({ ...edit, estimasi: e.target.value })
                    }
                    className="daisy-input daisy-input-bordered w-full"
                  />
                </div>
              </div>

              <div className="daisy-card-actions justify-end">
                <button
                  type="button"
                  onClick={() => setEdit(null)}
                  className="daisy-btn daisy-btn-ghost"
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="daisy-btn daisy-btn-primary"
                >
                  Simpan Perubahan
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
