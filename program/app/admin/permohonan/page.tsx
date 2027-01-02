
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import api from "@/lib/api/axios";

type StatusPermohonan =
  | "MENUNGGU"
  | "DIPROSES"
  | "SELESAI"
  | "PERLU_REVISI";

type Permohonan = {
  id: string;
  nomor: string;
  nama: string;
  nik: string;
  layanan: string;
  tanggal: string;
  status: StatusPermohonan;
  catatan: string;
};



const warnaStatus: Record<StatusPermohonan, string> = {
  MENUNGGU: "bg-orange-100 text-orange-700",
  DIPROSES: "bg-blue-100 text-blue-700",
  SELESAI: "bg-green-100 text-green-700",
  PERLU_REVISI: "bg-red-100 text-red-700",
};

function namaStatus(status: StatusPermohonan) {
  if (status === "MENUNGGU") return "Menunggu";
  if (status === "DIPROSES") return "Diproses";
  if (status === "SELESAI") return "Selesai";
  return "Perlu Revisi";
}

const menuAdmin = [
  { href: "/admin", label: "Dashboard"},
  { href: "/admin/permohonan", label: "Data Permohonan"},
  { href: "/admin/masyarakat", label: "Data Masyarakat"},
  { href: "/admin/layanan", label: "Kelola Layanan"},
  { href: "/admin/laporan", label: "Laporan"},
];

export default function PermohonanAdminPage() {
  const [dataPermohonan, setDataPermohonan] = useState<Permohonan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pencarian, setPencarian] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [detail, setDetail] = useState<Permohonan | null>(null);
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);
  const [modeEdit, setModeEdit] = useState(false);
  const [statusBaru, setStatusBaru] = useState<StatusPermohonan>("MENUNGGU");
  const [catatanBaru, setCatatanBaru] = useState("");
  const [pesan, setPesan] = useState("");
  const [menyimpan, setMenyimpan] = useState(false);

  useEffect(() => {
  const getPermohonan = async () => {
    try {
      const response = await api.get("/admin/pengajuan");

      const data = response.data.data.map((item: {
        id: string;
        nomor: string;
        status: StatusPermohonan;
        catatan: string | null;
        createdAt: string;
        user: {
          email: string;
          profil: {
            nama: string;
            nik: string;
          } | null;
        };
        layanan: {
          nama: string;
        };
      }) => ({
        id: item.id,
        nomor: item.nomor,
        nama: item.user.profil?.nama ?? item.user.email,
        nik: item.user.profil?.nik ?? "-",
        layanan: item.layanan.nama,
        tanggal: new Date(item.createdAt).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        status: item.status,
        catatan: item.catatan ?? "",
      }));

      setDataPermohonan(data);
    } catch (error) {
      console.error("Get admin pengajuan error:", error);
      setError("Gagal memuat data permohonan.");
    } finally {
      setLoading(false);
    }
  };

  getPermohonan();
}, []);

  const hasilFilter = useMemo(() => {
    return dataPermohonan.filter((item) => {
      const kataKunci = pencarian.toLowerCase();

      const cocokPencarian =
        item.nama.toLowerCase().includes(kataKunci) ||
        item.nomor.toLowerCase().includes(kataKunci) ||
        item.layanan.toLowerCase().includes(kataKunci) ||
        item.nik.includes(kataKunci);

      const cocokStatus =
        filterStatus === "Semua" || item.status === filterStatus;

      return cocokPencarian && cocokStatus;
    });
  }, [dataPermohonan, pencarian, filterStatus]);

  const statistik = [
    { label: "Semua Permohonan", status: "Semua", warna: "blue" },
    { label: "Menunggu", status: "MENUNGGU", warna: "orange" },
    { label: "Diproses", status: "DIPROSES", warna: "indigo" },
    { label: "Selesai", status: "SELESAI", warna: "green" },
    { label: "Perlu Revisi", status: "PERLU_REVISI", warna: "red" },
  ];

  function bukaDetail(item: Permohonan) {
    setDetail(item);
    setStatusBaru(item.status);
    setCatatanBaru(item.catatan);
    setModeEdit(false);
    setPesan("");
  }

  async function simpanPerubahan() {
  if (statusBaru === "PERLU_REVISI" && !catatanBaru.trim()) {
    setPesan("Mohon isi catatan revisi untuk pemohon.");
    return;
  }

  if (!detail) return;

  try {
    setMenyimpan(true);
    setPesan("");

    const response = await api.patch(
      `/admin/pengajuan/${detail.id}/status`,
      {
        status: statusBaru,
        catatan: catatanBaru.trim(),
      }
    );

    const dataDiperbarui = {
      ...detail,
      status: response.data.data.status as StatusPermohonan,
      catatan: response.data.data.catatan ?? "",
    };

    setDataPermohonan((sebelumnya) =>
      sebelumnya.map((item) =>
        item.id === detail.id ? dataDiperbarui : item
      )
    );

    setDetail(dataDiperbarui);
    setModeEdit(false);
    setPesan("Status permohonan berhasil diperbarui.");
  } catch (error) {
    console.error("Update status pengajuan error:", error);
    setPesan("Gagal memperbarui status permohonan.");
  } finally {
    setMenyimpan(false);
  }
}

  const handleLogout = async () => {
  try {
    await api.post("/auth/logout");
    window.location.href = "/login";
  } catch (error) {
    console.error("Logout error:", error);
  }
};

  return (
    <main className="min-h-screen bg-slate-100">
      {/* MOBILE OVERLAY */}
      {sidebarTerbuka && (
        <button
          type="button"
          aria-label="Tutup menu"
          onClick={() => setSidebarTerbuka(false)}
          className="fixed inset-0 z-40 bg-slate-950/60 md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col daisy-bg-neutral daisy-text-neutral-content transition-transform duration-300 md:w-64 md:translate-x-0 ${
          sidebarTerbuka ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-800 p-6">
          <div>
            <h1 className="text-xl font-extrabold">E-SURAT DESA</h1>
            <p className="mt-1 text-xs text-slate-400">
              Panel Administrasi Desa
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSidebarTerbuka(false)}
            className="text-2xl text-slate-400 hover:text-white md:hidden"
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
                  onClick={() => setSidebarTerbuka(false)}
                  className={
                    menu.href === "/admin/permohonan"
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

      {/* MAIN AREA */}
      <section className="min-w-0 md:ml-64">
        {/* HEADER */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur sm:px-6 md:px-8">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSidebarTerbuka(true)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-xl text-slate-700 md:hidden"
            >
              ☰
            </button>

            <div className="min-w-0">
              <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                Data Permohonan
              </h2>
              <p className="mt-1 hidden text-sm text-slate-500 sm:block">
                Kelola dan periksa pengajuan surat masyarakat.
              </p>
            </div>
          </div>
        </header>

        <div className="space-y-6 p-4 sm:p-6 md:p-8">
          {/* PAGE TITLE */}
          <div>
            <h3 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              Daftar Permohonan Surat
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Pantau, periksa, dan kelola status pengajuan surat
              masyarakat.
            </p>
          </div>

          {/* STATISTICS */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
            {statistik.map((item) => {
              const jumlah = (status: string) => {
                if (status === "Semua") {
                  return dataPermohonan.length;
                }

                return dataPermohonan.filter((item) => item.status === status).length;
              };

              return (
                <button
                  key={(item.status)}
                  type="button"
                  onClick={() => setFilterStatus(item.status)}
                  className={`rounded-2xl border p-4 text-left transition sm:p-5 ${
                    filterStatus === item.status
                      ? "border-blue-500 bg-blue-50 shadow-sm"
                      : "border-slate-200 bg-white hover:border-blue-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold leading-5 text-slate-500 sm:text-sm">
                      {item.label}
                    </p>
                  </div>

                  <p className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                    {jumlah(item.status)}
                  </p>
                </button>
              );
            })}
          </div>

          {/* TABLE CARD */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 p-4 sm:p-5">
              <h4 className="font-bold text-slate-900">
                Daftar Pengajuan Masyarakat
              </h4>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Gunakan pencarian dan filter untuk menemukan permohonan.
              </p>

              <div className="mt-5 flex flex-col gap-3 md:flex-row">
                <input
                  type="text"
                  value={pencarian}
                  onChange={(e) => setPencarian(e.target.value)}
                  placeholder="Cari nama, NIK, nomor, atau layanan..."
                  className="form-input min-w-0 flex-1"
                />

                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="form-input w-full md:w-56"
                >
                  <option value="Semua">Semua Status</option>
                  <option value="MENUNGGU">Menunggu</option>
                  <option value="DIPROSES">Diproses</option>
                  <option value="SELESAI">Selesai</option>
                  <option value="PERLU_REVISI">Perlu Revisi</option>
                </select>
              </div>
            </div>
            {loading && (
              <p className="px-5 py-3 text-sm text-slate-500">
                Memuat data permohonan...
              </p>
            )}

            {error && (
              <p className="px-5 py-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {loading && (
            <p className="px-5 py-3 text-sm text-slate-500">
              Memuat data permohonan...
            </p>
          )}

          {error && (
            <p className="px-5 py-3 text-sm text-red-600">
              {error}
            </p>
          )}

            {/* TABLE */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Nomor</th>
                    <th className="px-5 py-4">Pemohon</th>
                    <th className="px-5 py-4">Jenis Surat</th>
                    <th className="px-5 py-4">Tanggal</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Aksi</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {hasilFilter.map((item) => (
                    <tr
                      key={item.nomor}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-700">
                        {item.nomor}
                      </td>

                      <td className="px-5 py-4">
                        <p className="font-semibold text-slate-800">
                          {item.nama}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {item.nik}
                        </p>
                      </td>

                      <td className="max-w-[230px] px-5 py-4 text-slate-600">
                        {item.layanan}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                        {item.tanggal}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold ${warnaStatus[item.status]}`}
                        >
                          {namaStatus(item.status)}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() => bukaDetail(item)}
                          className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-100"
                        >
                          Lihat Detail
                        </button>
                      </td>
                    </tr>
                  ))}

                  {!loading && !error && hasilFilter.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-5 py-12 text-center"
                      >
                        <div className="text-3xl">📭</div>
                        <p className="mt-3 font-semibold text-slate-700">
                          Permohonan tidak ditemukan
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          Coba ubah kata kunci atau filter pencarian.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-500">
              Menampilkan {hasilFilter.length} dari {dataPermohonan.length} permohonan.
            </div>
          </div>

          <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
            <p className="text-xs leading-6 text-blue-800 sm:text-sm">
              <strong>Catatan:</strong> Data permohonan diambil dari database.
              Perubahan status akan tersimpan dan dapat dilihat kembali setelah
              halaman dimuat ulang.
            </p>
          </div>
        </div>
      </section>

      {/* DETAIL MODAL */}
      {detail && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4"
          onClick={() => setDetail(null)}
        >
          <div
            className="my-auto w-full max-w-xl rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:p-6">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  Detail Permohonan
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  {detail.nomor}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setDetail(null)}
                className="flex h-9 w-9 items-center justify-center rounded-xl text-2xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                ×
              </button>
            </div>

            <div className="max-h-[70vh] space-y-5 overflow-y-auto p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-slate-500">Nama Pemohon</p>
                  <p className="mt-1 break-words text-sm font-bold text-slate-900">
                    {detail.nama}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">NIK</p>
                  <p className="mt-1 break-all text-sm font-bold text-slate-900">
                    {detail.nik}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Jenis Surat</p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {detail.layanan}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Tanggal Pengajuan</p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {detail.tanggal}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <p className="text-xs font-semibold text-slate-500">
                  Status Permohonan
                </p>

                <span
                  className={`mt-2 inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${warnaStatus[detail.status]}`}
                >
                 {namaStatus(detail.status)}
                </span>
              </div>

              {detail.catatan && (
                <div className="rounded-xl border border-orange-100 bg-orange-50 p-4">
                  <p className="text-xs font-bold text-orange-800">
                    Catatan untuk Pemohon
                  </p>
                  <p className="mt-2 text-sm leading-6 text-orange-700">
                    {detail.catatan}
                  </p>
                </div>
              )}

              {modeEdit && (
                <div className="space-y-4 border-t border-slate-100 pt-5">
                  <h4 className="font-bold text-slate-900">
                    Perbarui Permohonan
                  </h4>

                  <div>
                    <label
                      htmlFor="status"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Ubah Status
                    </label>

                    <select
                      id="status"
                      value={statusBaru}
                      onChange={(e) =>
                        setStatusBaru(e.target.value as StatusPermohonan)
                      }
                      className="form-input w-full"
                    >
                      <option value="MENUNGGU">Menunggu</option>
                      <option value="DIPROSES">Diproses</option>
                      <option value="SELESAI">Selesai</option>
                      <option value="PERLU_REVISI">Perlu Revisi</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="catatan"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Catatan untuk Pemohon
                    </label>

                    <textarea
                      id="catatan"
                      rows={3}
                      value={catatanBaru}
                      onChange={(e) => {
                        setCatatanBaru(e.target.value);
                        setPesan("");
                      }}
                      placeholder="Tuliskan catatan jika dokumen perlu diperbaiki..."
                      className="form-input w-full resize-y"
                    />
                    <p className="mt-1 text-xs text-slate-400">
                      Catatan wajib diisi jika status Perlu Revisi.
                    </p>
                  </div>

                  {pesan && (
                    <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                      {pesan}
                    </div>
                  )}
                </div>
              )}

              {!modeEdit && pesan && (
                <div className="rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                  ✓ {pesan}
                </div>
              )}
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 p-5 sm:flex-row sm:justify-end sm:p-6">
              {modeEdit ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setModeEdit(false);
                      setStatusBaru(detail.status);
                      setCatatanBaru(detail.catatan);
                      setPesan("");
                    }}
                    className="w-full rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 sm:w-auto"
                  >
                    Batal
                  </button>

                  <button
                    type="button"
                    onClick={simpanPerubahan}
                    disabled={menyimpan}
                    className="btn-primary w-full sm:w-auto"
                  >
                    {menyimpan ? "Menyimpan..." : "Simpan Status"}
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setDetail(null)}
                    className="w-full rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 sm:w-auto"
                  >
                    Tutup
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setModeEdit(true);
                      setPesan("");
                    }}
                    className="btn-primary w-full sm:w-auto"
                  >
                    Perbarui Status
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
