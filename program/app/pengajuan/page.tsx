
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

function FormPengajuan() {
  const searchParams = useSearchParams();
  const layananTerpilih = searchParams.get("layanan") || "";

  const [nama, setNama] = useState("");
  const [nik, setNik] = useState("");
  const [telepon, setTelepon] = useState("");
  const [alamat, setAlamat] = useState("");
  const [layanan, setLayanan] = useState(layananTerpilih);
  const [keperluan, setKeperluan] = useState("");
  const [dokumen, setDokumen] = useState<File | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    alert(
      "Formulir berhasil divalidasi. Pengiriman ke server akan diaktifkan setelah backend selesai dibuat."
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="container-main flex items-center justify-between py-5">
          <Link href="/" className="text-xl font-extrabold text-blue-800">
            E-SURAT DESA
          </Link>
          <Link
            href="/layanan"
            className="text-sm font-semibold text-slate-600 hover:text-blue-700"
          >
            ← Kembali ke Layanan
          </Link>
        </div>
      </header>

      <section className="container-main max-w-3xl py-12">
        <div className="mb-8">
          <span className="text-sm font-bold uppercase tracking-wider text-blue-700">
            Pelayanan Masyarakat
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900">
            Formulir Pengajuan Surat
          </h1>
          <p className="mt-3 leading-7 text-slate-600">
            Lengkapi informasi berikut untuk mengajukan surat administrasi desa.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
        >
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Informasi Pemohon
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Masukkan identitas sesuai data kependudukan.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Nama Lengkap
            </label>
            <input
              required
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Masukkan nama lengkap"
              className="form-input w-full"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              NIK
            </label>
            <input
              required
              type="text"
              inputMode="numeric"
              maxLength={16}
              minLength={16}
              value={nik}
              onChange={(e) => setNik(e.target.value.replace(/\D/g, ""))}
              placeholder="Masukkan 16 digit NIK"
              className="form-input w-full"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Nomor Telepon
            </label>
            <input
              required
              type="tel"
              value={telepon}
              onChange={(e) => setTelepon(e.target.value)}
              placeholder="Contoh: 08xxxxxxxxxx"
              className="form-input w-full"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Alamat Lengkap
            </label>
            <textarea
              required
              rows={3}
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              placeholder="Masukkan alamat tempat tinggal"
              className="form-input w-full"
            />
          </div>

          <div className="border-t border-slate-100 pt-6">
            <h2 className="text-lg font-bold text-slate-900">
              Detail Pengajuan
            </h2>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Jenis Layanan Surat
            </label>
            <select
              required
              value={layanan}
              onChange={(e) => setLayanan(e.target.value)}
              className="form-input w-full"
            >
              <option value="">Pilih jenis surat</option>
              <option value="Surat Keterangan Pindah">Surat Keterangan Pindah</option>
              <option value="Surat Keterangan Domisili">Surat Keterangan Domisili</option>
              <option value="Surat Keterangan Tidak Mampu">Surat Keterangan Tidak Mampu</option>
              <option value="Surat Keterangan Usaha">Surat Keterangan Usaha</option>
              <option value="Surat Keterangan Kelahiran">Surat Keterangan Kelahiran</option>
              <option value="Surat Keterangan Kematian">Surat Keterangan Kematian</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Keperluan Pengajuan
            </label>
            <textarea
              required
              rows={4}
              value={keperluan}
              onChange={(e) => setKeperluan(e.target.value)}
              placeholder="Jelaskan keperluan pengajuan surat"
              className="form-input w-full"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Dokumen Pendukung
            </label>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => setDokumen(e.target.files?.[0] || null)}
              className="form-input w-full"
            />
            <p className="mt-2 text-xs text-slate-500">
              Format PDF, JPG, atau PNG. Unggah dokumen sesuai persyaratan layanan.
            </p>
            {dokumen && (
              <p className="mt-2 text-sm text-blue-700">
                File dipilih: {dokumen.name}
              </p>
            )}
          </div>

          <div className="rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-800">
            Pastikan informasi yang dimasukkan sudah benar. Saat ini formulir
            masih dalam tahap frontend dan belum menyimpan data ke database.
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <button
              type="submit"
              className="btn-primary flex-1"
            >
              Kirim Pengajuan
            </button>
            <Link
              href="/layanan"
              className="btn-outline flex-1 text-center"
            >
              Batal
            </Link>
          </div>
        </form>
      </section>

      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="container-main text-center text-sm text-slate-500">
          © 2026 E-SURAT DESA. Sistem Pelayanan Administrasi Desa.
        </div>
      </footer>
    </main>
  );
}

export default function PengajuanPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Memuat formulir...</div>}>
      <FormPengajuan />
    </Suspense>
  );
}
