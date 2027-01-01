
"use client";

import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type RiwayatItem = {
  id: string;
  nomor: string;
  layanan: string;
  tanggal: string;
  status: string;
  warna: string;
  keterangan: string;
};

type PengajuanApi = {
  id: string;
  nomor: string;
  keperluan: string;
  status: "MENUNGGU" | "DIPROSES" | "SELESAI" | "PERLU_REVISI";
  catatan: string | null;
  createdAt: string;
  updatedAt: string;
  layanan: {
    nama: string;
    estimasi: string;
  };
}
  type DetailPengajuanApi = {
  id: string;
  nomor: string;
  keperluan: string;
  status: "MENUNGGU" | "DIPROSES" | "SELESAI" | "PERLU_REVISI";
  catatan: string | null;
  createdAt: string;
  updatedAt: string;
  layanan: {
    nama: string;
    deskripsi: string;
    estimasi: string;
    persyaratan: string;
  };
  dokumen: {
    id: string;
    namaFile: string;
    namaAsli: string;
    mimeType: string;
    ukuran: number;
    createdAt: string;
  }[];
  riwayat: {
    status: "MENUNGGU" | "DIPROSES" | "SELESAI" | "PERLU_REVISI";
    catatan: string | null;
    createdAt: string;
  }[];
};


const menuNavigasi = [
  { href: "/dashboard",label: "Dashboard" },
  { href: "/layanan",label: "Ajukan Surat" },
  { href: "/riwayat",label: "Riwayat Pengajuan" },
  { href: "/profil",label: "Profil Saya" },
];

export default function RiwayatPage() {
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);
  const [kataKunci, setKataKunci] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [riwayat, setRiwayat] = useState<RiwayatItem[]>([]);
  const [pengajuanTerpilih, setPengajuanTerpilih] =
  useState<RiwayatItem | null>(null);
  const [sedangMemuat, setSedangMemuat] = useState(true);
  const [pesanError, setPesanError] = useState("");
  const [detailPengajuan, setDetailPengajuan] =
  useState<DetailPengajuanApi | null>(null);
  const [sedangMemuatDetail, setSedangMemuatDetail] = useState(false);

  const router = useRouter();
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


useEffect(() => {
  const ambilRiwayat = async () => {
    try {
      const response = await axios.get("/api/pengajuan");

      const data: PengajuanApi[] = response.data.data;

      const hasil = data.map((item) => {
        let status = "Menunggu";
        let warna = "bg-yellow-100 text-yellow-700";

        if (item.status === "DIPROSES") {
          status = "Diproses";
          warna = "bg-blue-100 text-blue-700";
        } else if (item.status === "SELESAI") {
          status = "Selesai";
          warna = "bg-green-100 text-green-700";
        } else if (item.status === "PERLU_REVISI") {
          status = "Perlu Revisi";
          warna = "bg-orange-100 text-orange-700";
        }

        return {
          id: item.id,
          nomor: item.nomor,
          layanan: item.layanan.nama,
          tanggal: new Date(item.createdAt).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
          }),
          status,
          warna,
          keterangan: item.catatan || item.keperluan,
        };
      });

      setRiwayat(hasil);
    } catch (error) {
      console.error("Gagal mengambil riwayat pengajuan:", error);
      setPesanError("Riwayat pengajuan gagal dimuat.");
    } finally {
      setSedangMemuat(false);
    }
  };

  ambilRiwayat();
}, []);


    const bukaDetail = async (id: string) => {
      setPengajuanTerpilih(
        riwayat.find((item) => item.id === id) || null
      );
      setDetailPengajuan(null);
      setSedangMemuatDetail(true);

      try {
        const response = await axios.get(`/api/pengajuan/${id}`);
        setDetailPengajuan(response.data.data);
      } catch (error) {
        console.error("Gagal mengambil detail pengajuan:", error);
      } finally {
        setSedangMemuatDetail(false);
      }
    };

    const unduhDokumen = async (id: string) => {
  try {
    const response = await axios.get(
      `/api/dokumen/${id}/download`
    );

    const link = document.createElement("a");
    link.href = response.data.data.downloadUrl;
    link.download = "";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error("Gagal mengunduh dokumen:", error);
    alert("Dokumen gagal diunduh. Silakan coba lagi.");
  }
};

  const tutupSidebar = () => setSidebarTerbuka(false);

  const daftarRiwayat = riwayat.filter((item) => {
    const cocokPencarian =
      item.nomor.toLowerCase().includes(kataKunci.toLowerCase()) ||
      item.layanan.toLowerCase().includes(kataKunci.toLowerCase());

    const cocokStatus =
      filterStatus === "Semua" || item.status === filterStatus;

    return cocokPencarian && cocokStatus;
  });

  const totalPengajuan = riwayat.length;
  const totalDiproses = riwayat.filter(
    (item) => item.status === "Diproses"
  ).length;
  const totalSelesai = riwayat.filter(
    (item) => item.status === "Selesai"
  ).length;
  const totalRevisi = riwayat.filter(
    (item) => item.status === "Perlu Revisi"
  ).length;

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50">
      {/* OVERLAY SIDEBAR */}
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
                  item.href === "/riwayat"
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
          <span>↪</span>
          Keluar
        </button>
        </div>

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
                  Portal Masyarakat / Riwayat
                </p>
                <h2 className="mt-1 text-lg font-extrabold text-slate-900 sm:text-xl">
                  Riwayat Pengajuan
                </h2>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 border-l border-slate-200 pl-3 sm:gap-3 sm:pl-4">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-bold text-slate-800">{namaMasyarakat}</p>
                <p className="text-xs text-slate-400">Masyarakat</p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-extrabold text-blue-700">
                {inisialNama}
              </div>
            </div>
          </div>
        </header>

        {/* ISI HALAMAN */}
        <div className="mx-auto w-full max-w-[1200px] p-4 sm:p-6 md:p-10">
          {/* HERO */}
          <section className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white sm:p-8">
            <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/10" />

            <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-100">
                  Aktivitas Masyarakat
                </span>

                <h1 className="mt-4 text-2xl font-extrabold leading-tight sm:text-3xl">
                  Riwayat Pengajuan Surat
                </h1>

                <p className="mt-3 text-sm leading-7 text-blue-100 sm:text-base">
                  Pantau perkembangan permohonan surat administrasi desa
                  dan lihat informasi status pengajuan Anda.
                </p>
              </div>

              <Link
                href="/layanan"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-800 px-5 py-3 text-sm font-bold text-blue-700 shadow-sm transition hover:bg-blue-50"
              >
                <span>+</span>
                Buat Pengajuan
              </Link>
            </div>
          </section>

          {/* STATISTIK */}
          <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-500">
                  Total Pengajuan
                </p>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl">
                  📄
                </span>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-slate-900">
                {String(totalPengajuan).padStart(2, "0")}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Seluruh permohonan
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-500">
                  Sedang Diproses
                </p>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl">
                  ⏳
                </span>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-blue-700">
                {String(totalDiproses).padStart(2, "0")}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Menunggu pemeriksaan
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-500">Selesai</p>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-xl">
                  ✓
                </span>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-green-700">
                {String(totalSelesai).padStart(2, "0")}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Surat telah selesai
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-500">
                  Perlu Revisi
                </p>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-xl">
                  !
                </span>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-orange-600">
                {String(totalRevisi).padStart(2, "0")}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Perlu perbaikan dokumen
              </p>
            </div>
          </section>

          {/* DAFTAR RIWAYAT */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">
                    Daftar Permohonan
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Lihat dan pantau seluruh pengajuan surat Anda.
                  </p>
                </div>

                <span className="text-xs font-medium text-slate-400">
                  {daftarRiwayat.length} data ditampilkan
                </span>
              </div>

              {/* PENCARIAN DAN FILTER */}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <div className="relative min-w-0 flex-1">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    ⌕
                  </span>
                  <input
                    type="text"
                    value={kataKunci}
                    onChange={(e) => setKataKunci(e.target.value)}
                    placeholder="Cari nomor atau jenis surat..."
                    className="form-input w-full pl-10"
                  />
                </div>

                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="form-input w-full sm:w-52"
                >
                  <option value="Semua">Semua Status</option>
                  <option value="Menunggu">Menunggu</option>
                  <option value="Diproses">Diproses</option>
                  <option value="Selesai">Selesai</option>
                  <option value="Perlu Revisi">Perlu Revisi</option>
                </select>
              </div>
            </div>

            {/* LIST DATA */}
              {sedangMemuat ? (
                <p className="p-8 text-center text-sm text-slate-500">
                  Memuat riwayat pengajuan...
                </p>
              ) : pesanError ? (
                <p className="p-8 text-center text-sm text-red-600">
                  {pesanError}
                </p>
              ) : daftarRiwayat.length > 0 ? (
              <div className="divide-y divide-slate-100">
                {daftarRiwayat.map((item) => (
                  <div
                    key={item.nomor}
                    className="flex flex-col gap-4 p-5 transition hover:bg-slate-50 sm:p-6 md:flex-row md:items-center md:justify-between"
                  >
                    <div className="flex min-w-0 gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl">
                        📄
                      </div>

                      <div className="min-w-0">
                        <h3 className="break-words font-bold text-slate-900">
                          {item.layanan}
                        </h3>

                        <p className="mt-1 break-all text-xs font-semibold text-blue-700">
                          {item.nomor}
                        </p>

                        <p className="mt-2 text-sm text-slate-500">
                          Tanggal pengajuan: {item.tanggal}
                        </p>

                        <p className="mt-2 text-sm leading-6 text-slate-600">
                          {item.keterangan}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-3 md:justify-end">
                      <span
                        className={`rounded-full px-4 py-2 text-xs font-bold ${item.warna}`}
                      >
                        {item.status}
                      </span>

                      <button
                        type="button"
                        onClick={() => bukaDetail(item.id)}
                        className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                      >
                        Detail
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="px-5 py-16 text-center">
                <div className="mb-4 text-4xl">🔍</div>
                <h3 className="font-bold text-slate-800">
                  Data pengajuan tidak ditemukan
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Coba gunakan kata kunci atau filter status lainnya.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setKataKunci("");
                    setFilterStatus("Semua");
                  }}
                  className="mt-4 text-sm font-bold text-blue-700 hover:text-blue-800"
                >
                  Reset pencarian
                </button>
              </div>
            )}
          </section>

          {/* INFORMASI */}
          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5">
            <div className="flex items-start gap-3">
              <span className="text-xl">ℹ️</span>
              <p className="text-sm leading-6 text-blue-800">
                <strong>Informasi:</strong> Data riwayat pengajuan ditampilkan
                berdasarkan permohonan yang telah dikirim melalui akun masyarakat.
                Perubahan status dapat dipantau melalui halaman ini.
              </p>
            </div>
          </div>

          {/* FOOTER */}
          <footer className="mt-10 border-t border-slate-200 py-6 text-center text-xs leading-6 text-slate-400">
            © 2026 E-SURAT DESA. Sistem Pelayanan Administrasi Desa.
          </footer>
        </div>
      </div>

      {/* MODAL DETAIL */}
      {pengajuanTerpilih && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-[2px]"
          onClick={() => setPengajuanTerpilih(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="judul-detail"
            className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  Informasi Pengajuan
                </p>
                <h2
                  id="judul-detail"
                  className="mt-2 text-xl font-extrabold text-slate-900"
                >
                  Detail Permohonan
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setPengajuanTerpilih(null)}
                aria-label="Tutup detail"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xl text-slate-500 transition hover:bg-slate-100"
              >
                ×
              </button>
            </div>

            <div className="mt-6 space-y-4">
  {sedangMemuatDetail ? (
    <p className="py-6 text-center text-sm text-slate-500">
      Memuat detail pengajuan
    </p>
  ) : detailPengajuan ? (
    <>
      <div>
        <p className="text-xs font-medium text-slate-400">
          Nomor Pengajuan
        </p>
        <p className="mt-1 break-all font-bold text-blue-700">
          {detailPengajuan.nomor}
        </p>
      </div>

      <div>
        <p className="text-xs font-medium text-slate-400">
          Jenis Layanan
        </p>
        <p className="mt-1 font-bold text-slate-800">
          {detailPengajuan.layanan.nama}
        </p>
      </div>

      <div>
        <p className="text-xs font-medium text-slate-400">
          Deskripsi Layanan
        </p>
        <p className="mt-1 text-sm leading-6 text-slate-700">
          {detailPengajuan.layanan.deskripsi || "Tidak ada deskripsi layanan."}
        </p>
      </div>

      <div>
        <p className="text-xs font-medium text-slate-400">
          Persyaratan
        </p>
        <p className="mt-1 whitespace-pre-line text-sm leading-6 text-slate-700">
          {detailPengajuan.layanan.persyaratan || "Tidak ada persyaratan."}
        </p>
      </div>

      <div>
        <p className="text-xs font-medium text-slate-400">
          Keperluan
        </p>
        <p className="mt-1 text-sm text-slate-700">
          {detailPengajuan.keperluan}
        </p>
      </div>

      <div>
        <p className="text-xs font-medium text-slate-400">
          Estimasi Layanan
        </p>
        <p className="mt-1 text-sm text-slate-700">
          {detailPengajuan.layanan.estimasi}
        </p>
      </div>

      <div className="rounded-xl bg-slate-50 p-4">
        <p className="text-xs font-bold text-slate-500">
          Keterangan Admin
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-700">
          {detailPengajuan.catatan || "Belum ada catatan dari admin."}
        </p>
      </div>
      <div>
        <p className="text-xs font-bold text-slate-500">
          Riwayat Status
        </p>

        <div className="mt-3 space-y-4">
          {detailPengajuan.riwayat.map((item, index) => {
            let status = "Menunggu";

            if (item.status === "DIPROSES") {
              status = "Diproses";
            } else if (item.status === "SELESAI") {
              status = "Selesai";
            } else if (item.status === "PERLU_REVISI") {
              status = "Perlu Revisi";
            }

            return (
              <div key={index} className="border-l-2 border-blue-200 pl-4">
                <p className="text-sm font-bold text-slate-800">
                  {status}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {new Date(item.createdAt).toLocaleString("id-ID", {
                    dateStyle: "long",
                    timeStyle: "short",
                  })}
                </p>
                {item.catatan && (
                  <p className="mt-1 text-sm text-slate-600">
                    {item.catatan}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div>
        <p className="text-xs font-bold text-slate-500">
          Dokumen Terlampir
        </p>

        <div className="mt-3 space-y-2">
          {detailPengajuan.dokumen.length > 0 ? (
            detailPengajuan.dokumen.map((dokumen) => (
              <div
                key={dokumen.id}
                className="rounded-xl border border-slate-200 p-3"
              >
                <p className="break-all text-sm font-semibold text-slate-800">
                  {dokumen.namaAsli}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {(dokumen.ukuran / 1024).toFixed(2)} KB
                  <button
                  type="button"
                  onClick={() => unduhDokumen(dokumen.id)}
                  className="mt-3 rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-blue-700"
                >
                  Unduh Dokumen
                </button>
                </p>
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-500">
              Belum ada dokumen yang diunggah.
            </p>
          )}
        </div>
      </div>
          </>
        ) : (
          <p className="py-6 text-center text-sm text-red-500">
            Detail pengajuan gagal dimuat.
          </p>
        )}
      </div>
            <button
              type="button"
              onClick={() => setPengajuanTerpilih(null)}
              className="btn-primary mt-6 w-full"
            >
              Tutup Detail
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
