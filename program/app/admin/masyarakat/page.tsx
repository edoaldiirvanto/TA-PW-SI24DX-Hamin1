
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import api from "@/lib/api/axios";

type Masyarakat = {
  id: string;
  nik: string;
  nama: string;
  email: string;
  telepon: string;
  alamat: string;
  tanggal: string;
  pengajuan: number;
};

const menuAdmin = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/permohonan", label: "Data Permohonan"},
  { href: "/admin/masyarakat", label: "Data Masyarakat"},
  { href: "/admin/layanan", label: "Kelola Layanan"},
  { href: "/admin/laporan", label: "Laporan"},
];

export default function MasyarakatAdminPage() {
  const [dataMasyarakat, setDataMasyarakat] = useState<Masyarakat[]>([]);
  const [totalPengajuan, setTotalPengajuan] = useState(0);
  const [editMode, setEditMode] = useState(false);
  const [formEdit, setFormEdit] = useState({
    nama: "",
    telepon: "",
    alamat: "",
  });
  const [simpanLoading, setSimpanLoading] = useState(false);
  const [simpanError, setSimpanError] = useState("");
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pencarian, setPencarian] = useState("");
  const [detail, setDetail] = useState<Masyarakat | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
useEffect(() => {
  const getMasyarakat = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/admin/masyarakat", {
        params: {
          cari: pencarian,
          halaman: 1,
          batas: 100,
        },
      });

      const data = response.data.data.map((item: {
        id: string;
        email: string;
        createdAt: string;
        profil: {
          nama: string;
          nik: string;
          telepon: string;
          alamat: string;
        } | null;
        totalPengajuan: number;
      }) => ({
        id: item.id,
        nama: item.profil?.nama ?? item.email,
        nik: item.profil?.nik ?? "-",
        email: item.email,
        telepon: item.profil?.telepon ?? "-",
        alamat: item.profil?.alamat ?? "-",
        tanggal: new Date(item.createdAt).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        pengajuan: item.totalPengajuan,
      }));

      setDataMasyarakat(data);
      setTotalPengajuan(response.data.totalPengajuan);
    } catch (error) {
      console.error("Get admin masyarakat error:", error);
      setError("Gagal memuat data masyarakat.");
    } finally {
      setLoading(false);
    }
  };

  getMasyarakat();
},  [pencarian]);

const lihatDetail = async (masyarakat: Masyarakat) => {
  setDetail(masyarakat);
  setDetailLoading(true);
  setDetailError("");

  try {
    const response = await api.get(`/admin/masyarakat/${masyarakat.id}`);
    const item = response.data.data;

    setDetail({
      id: item.id,
      nama: item.profil?.nama ?? item.email,
      nik: item.profil?.nik ?? "-",
      email: item.email,
      telepon: item.profil?.telepon ?? "-",
      alamat: item.profil?.alamat ?? "-",
      tanggal: new Date(item.createdAt).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      pengajuan: item.totalPengajuan,
    });
  } catch (error) {
    console.error("Get detail masyarakat error:", error);
    setDetailError("Gagal memuat detail masyarakat.");
  } finally {
    setDetailLoading(false);
  }
};

const mulaiEdit = () => {
  if (!detail) return;

  setFormEdit({
    nama: detail.nama,
    telepon: detail.telepon,
    alamat: detail.alamat,
  });

  setSimpanError("");
  setEditMode(true);
};

const simpanEdit = async () => {
  if (!detail) return;

  setSimpanLoading(true);
  setSimpanError("");

  try {
    const response = await api.patch(
      `/admin/masyarakat/${detail.id}`,
      formEdit
    );

    const profil = response.data.data.profil;

    const dataBaru = {
      ...detail,
      nama: profil.nama,
      telepon: profil.telepon,
      alamat: profil.alamat,
    };

    setDetail(dataBaru);

    setDataMasyarakat((dataSebelumnya) =>
      dataSebelumnya.map((item) =>
        item.id === detail.id ? dataBaru : item
      )
    );

    setEditMode(false);
  } catch (error) {
    console.error("Update masyarakat error:", error);
    setSimpanError("Gagal menyimpan perubahan data masyarakat.");
  } finally {
    setSimpanLoading(false);
  }
};

  const handleLogout = async () => {
  try {
    await api.post("/auth/logout");
    window.location.href = "/login";
  } catch (error) {
    console.error("Logout error:", error);
  }
};


  return (
    <main className="min-h-screen bg-slate-50">
      {/* SIDEBAR MOBILE OVERLAY */}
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
                menu.href === "/admin/masyarakat"
                  ? "bg-blue-600 font-semibold text-white shadow-lg shadow-blue-950/30"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {menu.label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-slate-800 p-4">
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="flex h-11 items-center justify-center rounded-lg text-sm text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              Kembali ke Beranda
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="flex h-11 items-center justify-center rounded-lg border border-red-500 text-sm font-semibold text-red-400 transition hover:bg-red-600 hover:text-white"
            >
              Keluar
            </button>
          </div>
        </div>
      </aside>

      {/* KONTEN UTAMA */}
      <section className="min-h-screen min-w-0 md:pl-64">
        {/* HEADER */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur sm:px-6 md:px-8">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-xl text-slate-700 transition hover:bg-slate-100 md:hidden"
              aria-label="Buka menu"
            >
              ☰
            </button>

            <div className="min-w-0">
              <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                Data Masyarakat
              </h2>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Kelola dan lihat informasi masyarakat yang terdaftar.
              </p>
            </div>
          </div>
        </header>

        <div className="space-y-6 p-4 sm:p-6 md:p-8">
          {/* JUDUL HALAMAN */}
          <div>
            <p className="text-sm font-semibold text-blue-600">
              Administrasi / Data Masyarakat
            </p>
            <h3 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Daftar Masyarakat
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Informasi warga yang telah terdaftar dalam sistem E-SURAT DESA.
              Admin dapat melihat informasi dan riwayat pengajuan setiap warga.
            </p>
          </div>

          {/* STATISTIK */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Total Masyarakat
                  </p>
                  <p className="mt-2 text-3xl font-extrabold text-slate-900">
                    {dataMasyarakat.length}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Warga terdaftar
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                  👥
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Total Pengajuan
                  </p>
                  <p className="mt-2 text-3xl font-extrabold text-blue-700">
                    {totalPengajuan}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Seluruh pengajuan warga
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl">
                  📄
                </div>
              </div>
            </div>
          </div>

          {/* TABEL MASYARAKAT */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 p-5 sm:p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h4 className="text-lg font-bold text-slate-900">
                    Data Warga Terdaftar
                  </h4>
                  <p className="mt-1 text-sm text-slate-500">
                    Menampilkan informasi akun masyarakat.
                  </p>
                </div>

                <div className="relative w-full lg:max-w-sm">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    🔍
                  </span>
                  <input
                    type="text"
                    value={pencarian}
                    onChange={(e) => setPencarian(e.target.value)}
                    placeholder="Cari nama, NIK, email, alamat..."
                    className="form-input w-full pl-11"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>
                  Menampilkan{" "}
                  <strong className="text-slate-800">
                    {dataMasyarakat.length}
                  </strong>{" "}
                  dari {dataMasyarakat.length} masyarakat
                </span>

                {pencarian && (
                  <button
                    type="button"
                    onClick={() => setPencarian("")}
                    className="font-semibold text-blue-600 hover:text-blue-800"
                  >
                    Hapus pencarian
                  </button>
                )}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-4 font-semibold">
                      Nama Masyarakat
                    </th>
                    <th className="px-5 py-4 font-semibold">NIK</th>
                    <th className="px-5 py-4 font-semibold">Email</th>
                    <th className="px-5 py-4 font-semibold">Nomor Telepon</th>
                    <th className="px-5 py-4 font-semibold">Pengajuan</th>
                    <th className="px-5 py-4 text-center font-semibold">
                      Aksi
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {dataMasyarakat.map((item) => (
                    <tr
                      key={item.nik}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="whitespace-nowrap px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                            {item.nama.charAt(0)}
                          </div>
                          <span className="font-semibold text-slate-800">
                            {item.nama}
                          </span>
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                        {item.nik}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {item.email}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                        {item.telepon}
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex whitespace-nowrap rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                          {item.pengajuan} Pengajuan
                        </span>
                      </td>

                      <td className="px-5 py-4 text-center">
                        <button
                          type="button"
                          onClick={() => lihatDetail(item)}
                          className="rounded-lg px-3 py-2 font-semibold text-blue-700 transition hover:bg-blue-50"
                        >
                          Detail →
                        </button>
                      </td>
                    </tr>
                  ))}

                  {!loading && !error && dataMasyarakat.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-5 py-14 text-center"
                      >
                        <div className="text-4xl">🔍</div>
                        <p className="mt-3 font-semibold text-slate-700">
                          Data masyarakat tidak ditemukan
                        </p>
                        <p className="mt-1 text-sm text-slate-400">
                          Coba gunakan kata kunci pencarian lainnya.
                        </p>
                        <button
                          type="button"
                          onClick={() => setPencarian("")}
                          className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-800"
                        >
                          Reset pencarian
                        </button>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* INFORMASI */}
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
            <div className="flex items-start gap-3">
              <div>
                <p className="font-bold text-blue-900">
                  Informasi Data Masyarakat
                </p>
                <p className="mt-1 text-sm leading-6 text-blue-800">
                    Data masyarakat ditampilkan berdasarkan akun yang telah
                    terdaftar pada sistem E-SURAT DESA. Admin dapat melihat
                    informasi warga dan jumlah pengajuan yang telah dilakukan.
                  </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MODAL DETAIL MASYARAKAT */}
      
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
            {editMode ? "Edit Data Masyarakat" : "Detail Masyarakat"}
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Informasi akun warga
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setDetail(null);
            setEditMode(false);
          }}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-500 transition hover:bg-slate-200 hover:text-slate-900"
          aria-label="Tutup detail"
        >
          ×
        </button>
      </div>

      <div className="max-h-[65vh] space-y-5 overflow-y-auto p-6">
        {!editMode ? (
          <>
            {detailLoading && (
              <p className="rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
                Memuat detail masyarakat...
              </p>
            )}

            {detailError && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {detailError}
              </p>
            )}

            <div className="flex items-center gap-4 rounded-xl bg-blue-50 p-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-xl font-extrabold text-blue-700">
                {detail.nama.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="font-bold text-slate-900">
                  {detail.nama}
                </p>
                <p className="break-all text-sm text-slate-500">
                  {detail.email}
                </p>
              </div>
            </div>

            {[
              { label: "NIK", value: detail.nik },
              { label: "Nomor Telepon", value: detail.telepon },
              { label: "Alamat", value: detail.alamat },
              { label: "Tanggal Registrasi", value: detail.tanggal },
              {
                label: "Jumlah Pengajuan",
                value: `${detail.pengajuan} Pengajuan`,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="border-b border-slate-100 pb-4 last:border-0"
              >
                <p className="text-xs font-medium text-slate-400">
                  {item.label}
                </p>
                <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                  {item.value}
                </p>
              </div>
            ))}
          </>
        ) : (
          <div className="space-y-4">
            {[
              { label: "Nama Lengkap", field: "nama" as const },
              { label: "Nomor Telepon", field: "telepon" as const },
              { label: "Alamat", field: "alamat" as const },
            ].map((item) => (
              <div key={item.field}>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  {item.label}
                </label>
                <input
                  type="text"
                  value={formEdit[item.field]}
                  onChange={(e) =>
                    setFormEdit({
                      ...formEdit,
                      [item.field]: e.target.value,
                    })
                  }
                  className="form-input w-full"
                />
              </div>
            ))}

            {simpanError && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {simpanError}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="border-t border-slate-100 p-5">
        {!editMode ? (
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setDetail(null)}
              className="btn-secondary flex-1"
            >
              Tutup Detail
            </button>

            <button
              type="button"
              onClick={mulaiEdit}
              disabled={detailLoading}
              className="btn-primary flex-1"
            >
              Edit Data
            </button>
          </div>
        ) : (
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                setEditMode(false);
                setSimpanError("");
              }}
              disabled={simpanLoading}
              className="flex-1 rounded-lg border border-slate-300 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50"
            >
              Batal
            </button>

            <button
              type="button"
              onClick={simpanEdit}
              disabled={simpanLoading}
              className="btn-primary flex-1"
            >
              {simpanLoading ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </div>
        )}
      </div>
    </div>
  </div>
)}
    </main>
  );
}
