
"use client";

import Link from "next/link";
import axios from "axios";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

const menuNavigasi = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/layanan", label: "Ajukan Surat" },
  { href: "/riwayat", label: "Riwayat Pengajuan" },
  { href: "/profil", label: "Profil Saya" },
];

type Layanan = {
  id: string;
  nama: string;
  deskripsi: string;
  estimasi: string;
  persyaratan: string;
};

function FormPengajuan() {
  const searchParams = useSearchParams();
  const layananTerpilih = searchParams.get("layanan") || "";

  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);
  const [nama, setNama] = useState("");
  const [nik, setNik] = useState("");
  const [telepon, setTelepon] = useState("");
  const [alamat, setAlamat] = useState("");
  const [daftarLayanan, setDaftarLayanan] = useState<Layanan[]>([]);
  const [layanan, setLayanan] = useState(layananTerpilih);
  const [keperluan, setKeperluan] = useState("");
  const [dokumen, setDokumen] = useState<File[]>([]);
  const [pesanFile, setPesanFile] = useState("");
  const [sedangMengirim, setSedangMengirim] = useState(false);
  const [pesanPengajuan, setPesanPengajuan] = useState("");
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

 useEffect(() => {
  async function ambilLayanan() {
    try {
      const response = await axios.get("/api/layanan");
      const hasil = response.data;

      if (hasil.success) {
        setDaftarLayanan(hasil.data);

        const layanan = hasil.data.find(
          (item: Layanan) => item.nama === layananTerpilih
        );

        if (layanan) {
          setLayanan(layanan.id);
        }
      }
    } catch (error) {
      console.error("Gagal mengambil daftar layanan:", error);
    }
  }

  async function ambilProfil() {
    try {
      const response = await axios.get("/api/masyarakat/profil");

      if (response.data.success) {
        const profil = response.data.data;

        setNama(profil.nama);
        setNik(profil.nik);
        setTelepon(profil.telepon);
        setAlamat(profil.alamat);
      }
    } catch (error) {
      console.error("Gagal mengambil profil masyarakat:", error);
    }
  }

  ambilLayanan();
  ambilProfil();
}, [layananTerpilih]);

  const tutupSidebar = () => setSidebarTerbuka(false);
  const bagianNama = nama.trim().split(/\s+/);
  const inisialNama =
  bagianNama.length > 1
    ? `${bagianNama[0][0]}${bagianNama[1][0]}`.toUpperCase()
    : nama.slice(0, 2).toUpperCase();

  function handleFileChange(files: FileList | null) {
  setPesanFile("");

  if (!files || files.length === 0) {
    setDokumen([]);
    return;
  }

  const daftarFile = Array.from(files);

  // Validasi maksimal 7 berkas
  if (daftarFile.length > 7) {
    setDokumen([]);
    setPesanFile("Maksimal 7 berkas untuk satu pengajuan.");
    return;
  }

  // Format file yang diperbolehkan
  const formatDiizinkan = [
    "application/pdf",
    "image/jpeg",
    "image/png",
  ];

  const fileTidakValid = daftarFile.find(
    (file) => !formatDiizinkan.includes(file.type)
  );

  if (fileTidakValid) {
    setDokumen([]);
    setPesanFile("Semua file harus berformat PDF, JPG, atau PNG.");
    return;
  }

  // Maksimal 5 MB untuk setiap file
  const fileTerlaluBesar = daftarFile.find(
    (file) => file.size > 5 * 1024 * 1024
  );

  if (fileTerlaluBesar) {
    setDokumen([]);
    setPesanFile("Setiap file memiliki batas ukuran maksimal 5 MB.");
    return;
  }

  setDokumen(daftarFile);
}
async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  if (nik.length !== 16) {
    alert("NIK harus terdiri dari 16 digit.");
    return;
  }

  if (!layanan) {
    alert("Silakan pilih jenis surat.");
    return;
  }

  if (pesanFile) {
    alert(pesanFile);
    return;
  }

  setSedangMengirim(true);
  setPesanPengajuan("");

  try {
    const response = await axios.post("/api/pengajuan", {
      layananId: layanan,
      keperluan: keperluan,
    });

    const hasil = response.data;

    if (!hasil.success) {
      setPesanPengajuan(
        hasil.message || "Pengajuan gagal dikirim."
      );
      return;
    }

    const pengajuanId = hasil.data.id;

    for (const file of dokumen) {
      try {
        // Meminta URL upload dokumen
        const responseUpload = await axios.post(
          `/api/pengajuan/${pengajuanId}/dokumen`,
          {
            namaAsli: file.name,
            mimeType: file.type,
            ukuran: file.size,
          }
        );

        const dataUpload = responseUpload.data.data;

        if (!responseUpload.data.success) {
          throw new Error(responseUpload.data.message);
        }

        // Mengunggah file ke penyimpanan
        await axios.put(dataUpload.uploadUrl, file, {
          headers: {
            "Content-Type": file.type,
          },
        });

        // Mengonfirmasi dokumen ke database
        const responseKonfirmasi = await axios.put(
          `/api/pengajuan/${pengajuanId}/dokumen`,
          {
            objectKey: dataUpload.objectKey,
            namaFile: dataUpload.namaFile,
            namaAsli: file.name,
            mimeType: file.type,
            ukuran: file.size,
          }
        );

        if (!responseKonfirmasi.data.success) {
          throw new Error(responseKonfirmasi.data.message);
        }
      } catch (error) {
        console.error(`Gagal mengunggah ${file.name}:`, error);

        setPesanPengajuan(
          `Pengajuan berhasil dibuat, tetapi dokumen ${file.name} gagal diunggah. Pengajuan sudah tersimpan. Silakan periksa riwayat pengajuan sebelum mencoba kembali.`
        );

        return;
      }
    }

    alert("Pengajuan dan dokumen berhasil disimpan.");
    router.push("/riwayat");
  } catch (error) {
    console.error("Gagal mengirim pengajuan:", error);

    if (axios.isAxiosError(error)) {
      setPesanPengajuan(
        error.response?.data?.message ||
          "Terjadi kesalahan saat mengirim pengajuan."
      );
    } else {
      setPesanPengajuan("Terjadi kesalahan saat mengirim pengajuan.");
    }
  } finally {
    setSedangMengirim(false);
  }
}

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
                  item.href === "/layanan"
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
              {inisialNama || "..."}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-800">
                {nama || "Memuat profil..."}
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
                  Portal Masyarakat / Pengajuan
                </p>
                <h2 className="mt-1 text-lg font-extrabold text-slate-900 sm:text-xl">
                  Formulir Pengajuan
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
        <div className="mx-auto w-full max-w-[1100px] p-4 sm:p-6 md:p-10">
          {/* JUDUL */}
          <section className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white sm:p-8">
            <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/10" />

            <div className="relative max-w-2xl">
              <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-100">
                Pelayanan Masyarakat
              </span>

              <h1 className="mt-4 text-2xl font-extrabold leading-tight sm:text-3xl">
                Formulir Pengajuan Surat
              </h1>

              <p className="mt-3 text-sm leading-7 text-blue-100 sm:text-base">
                Lengkapi informasi berikut dengan benar untuk mengajukan
                surat administrasi desa secara online.
              </p>
            </div>
          </section>

          {/* INFORMASI TAHAPAN */}
          <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 font-extrabold text-blue-700">
                1
              </span>
              <div>
                <p className="text-sm font-bold text-slate-800">Data Pemohon</p>
                <p className="text-xs text-slate-400">Identitas diri</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 font-extrabold text-blue-700">
                2
              </span>
              <div>
                <p className="text-sm font-bold text-slate-800">Detail Surat</p>
                <p className="text-xs text-slate-400">Jenis dan keperluan</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 font-extrabold text-blue-700">
                3
              </span>
              <div>
                <p className="text-sm font-bold text-slate-800">Dokumen</p>
                <p className="text-xs text-slate-400">File pendukung</p>
              </div>
            </div>
          </div>

          {/* FORMULIR */}
          <form
            onSubmit={handleSubmit}
            className="space-y-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 md:p-8"
          >
            {/* DATA PEMOHON */}
            <section>
              <div className="mb-5 border-b border-slate-100 pb-4">
                <h2 className="text-lg font-extrabold text-slate-900">
                  01. Informasi Pemohon
                </h2>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Masukkan identitas sesuai data kependudukan.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="nama"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Nama Lengkap <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="nama"
                    required
                    value={nama}
                    readOnly  
                    placeholder="Masukkan nama lengkap"
                    autoComplete="name"
                    className="form-input w-full min-w-0"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="nik"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    NIK <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="nik"
                    required
                    readOnly
                    type="text"
                    inputMode="numeric"
                    maxLength={16}
                    minLength={16}
                    value={nik}
                    placeholder="Masukkan 16 digit NIK"
                    className="form-input w-full min-w-0"
                  />
                  <p className="mt-1.5 text-xs text-slate-400">
                    {nik.length}/16 digit
                  </p>
                </div>

                <div className="min-w-0 md:col-span-2">
                  <label
                    htmlFor="telepon"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Nomor Telepon <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="telepon"
                    required
                    readOnly
                    type="tel"
                    value={telepon}
                    placeholder="Contoh: 08xxxxxxxxxx"
                    autoComplete="tel"
                    className="form-input w-full min-w-0"
                  />
                </div>

                <div className="min-w-0 md:col-span-2">
                  <label
                    htmlFor="alamat"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Alamat Lengkap <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="alamat"
                    required
                    readOnly
                    rows={3}
                    value={alamat}
                    placeholder="Masukkan alamat tempat tinggal"
                    autoComplete="street-address"
                    className="form-input w-full min-w-0 resize-y"
                  />
                </div>
              </div>
            </section>

            {/* DETAIL PENGAJUAN */}
            <section>
              <div className="mb-5 border-b border-slate-100 pb-4">
                <h2 className="text-lg font-extrabold text-slate-900">
                  02. Detail Pengajuan
                </h2>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  Pilih jenis surat dan jelaskan tujuan pengajuan.
                </p>
              </div>

              <div className="space-y-5">
                <div className="min-w-0">
                  <label
                    htmlFor="layanan"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Jenis Layanan Surat <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="layanan"
                    required
                    value={layanan}
                    onChange={(e) => setLayanan(e.target.value)}
                    className="form-input w-full min-w-0"
                  >
                    <option value="">Pilih jenis surat</option>
                    {daftarLayanan.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.nama}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="keperluan"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Keperluan Pengajuan <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="keperluan"
                    required
                    rows={4}
                    value={keperluan}
                    onChange={(e) => setKeperluan(e.target.value)}
                    placeholder="Jelaskan tujuan atau keperluan pengajuan surat..."
                    className="form-input w-full min-w-0 resize-y"
                  />
                </div>
              </div>
            </section>

            

{/* DOKUMEN */}
<section>
  <div className="mb-5 border-b border-slate-100 pb-4">
    <h2 className="text-lg font-extrabold text-slate-900">
      03. Dokumen Pendukung
    </h2>
    <p className="mt-1 text-sm leading-6 text-slate-500">
      Unggah dokumen yang diperlukan untuk mendukung pengajuan.
    </p>
  </div>

  <label
    htmlFor="dokumen"
    className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 text-center transition hover:border-blue-300 hover:bg-blue-50/50 sm:p-8"
  >
    <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
      📁
    </span>

    <span className="text-sm font-bold text-slate-800">
      Klik untuk memilih beberapa dokumen
    </span>

    <span className="mt-2 text-xs leading-5 text-slate-500">
      Format PDF, JPG, atau PNG.
      Maksimal 5 MB per file dan 7 berkas.
    </span>

    <input
      id="dokumen"
      type="file"
      multiple
      accept=".pdf,.jpg,.jpeg,.png"
      onChange={(e) => handleFileChange(e.target.files)}
      className="sr-only"
    />
  </label>

  {dokumen.length > 0 && (
    <div className="mt-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-bold text-slate-800">
          Dokumen Terpilih
        </p>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
          {dokumen.length}/7 Berkas
        </span>
      </div>

      {dokumen.map((file, index) => (
        <div
          key={`${file.name}-${index}`}
          className="flex min-w-0 items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4"
        >
          <span className="text-2xl">📄</span>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-green-800">
              {file.name}
            </p>

            <p className="text-xs text-green-700">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setDokumen((sebelumnya) =>
                sebelumnya.filter((_, i) => i !== index)
              );
              setPesanFile("");
            }}
            className="shrink-0 rounded-lg px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-100"
          >
            Hapus
          </button>
        </div>
      ))}
    </div>
  )}

  {pesanFile && (
    <p className="mt-3 text-sm font-semibold text-red-600">
      {pesanFile}
    </p>
  )}
</section>


            {/* INFORMASI */}
            <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
              <div className="flex items-start gap-3">
                <span className="text-xl">ℹ️</span>
                <p className="text-sm leading-6 text-blue-800">
                  Pastikan informasi yang dimasukkan sudah benar sebelum mengirim
                  pengajuan. Dokumen pendukung akan disimpan secara online dan
                  dapat diperiksa melalui halaman riwayat pengajuan.
                </p>
              </div>
            </div>

            {/* TOMBOL */}
            {pesanPengajuan && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {pesanPengajuan}
              </p>
            )}
            <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row">
              <Link
                href="/layanan"
                className="btn-outline flex w-full items-center justify-center text-center sm:w-1/3"
              >
                Batal
              </Link>

              <button
                type="submit"
                disabled={sedangMengirim}
                className="btn-primary flex w-full flex-1 items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {sedangMengirim ? "Mengirim Pengajuan..." : "Kirim Pengajuan"}
              </button>
            </div>
          </form>

          {/* FOOTER */}
          <footer className="mt-10 border-t border-slate-200 py-6 text-center text-xs leading-6 text-slate-400">
            © 2026 E-SURAT DESA. Sistem Pelayanan Administrasi Desa.
          </footer>
        </div>
      </div>
    </main>
  );
}

export default function PengajuanPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6 text-center text-sm font-medium text-slate-500">
          Memuat formulir pengajuan...
        </div>
      }
    >
      <FormPengajuan />
    </Suspense>
  );
}
