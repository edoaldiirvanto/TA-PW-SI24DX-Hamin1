
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export default function ProfilPage() {
  const [nama, setNama] = useState("Budi Santoso");
  const [nik, setNik] = useState("1871041505900001");
  const [email, setEmail] = useState("budi@gmail.com");
  const [telepon, setTelepon] = useState("081234567890");
  const [alamat, setAlamat] = useState(
    "Jl. Merdeka No. 10, Bandar Lampung"
  );
  const [pesan, setPesan] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (nik.length !== 16) {
      setPesan("NIK harus terdiri dari 16 digit angka.");
      return;
    }

    setPesan("Perubahan profil berhasil disimpan dalam simulasi frontend.");
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* HEADER */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="container-main flex min-h-[72px] flex-wrap items-center justify-between gap-3 py-3">
          <Link
            href="/"
            className="text-lg font-extrabold tracking-tight text-blue-800 sm:text-xl"
          >
            E-SURAT DESA
          </Link>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:px-4 sm:text-sm"
          >
            <span>←</span>
            Kembali ke Dashboard
          </Link>
        </div>
      </header>

      {/* CONTENT */}
      <section className="container-main max-w-6xl py-8 sm:py-12">
        {/* PAGE TITLE */}
        <div className="mb-8">
          <span className="inline-flex rounded-full bg-blue-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
            Pengaturan Akun
          </span>

          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Profil Masyarakat
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Periksa dan perbarui informasi identitas akun Anda untuk
            memastikan data administrasi tetap sesuai.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {/* PROFILE CARD */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-blue-50 bg-blue-100 text-3xl font-extrabold text-blue-800 sm:h-24 sm:w-24 sm:text-4xl">
                {nama.charAt(0).toUpperCase() || "M"}
              </div>

              <h2 className="mt-4 break-words text-lg font-bold text-slate-900">
                {nama || "Nama Masyarakat"}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Akun Masyarakat
              </p>

              <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-xs font-bold text-green-700">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Akun Terdaftar
              </span>
            </div>

            <div className="mt-7 border-t border-slate-100 pt-5">
              <p className="text-xs font-medium text-slate-500">
                Nomor Induk Kependudukan
              </p>

              <p className="mt-2 break-all text-sm font-bold tracking-wide text-slate-800">
                {nik || "-"}
              </p>
            </div>

            <div className="mt-5 rounded-xl bg-blue-50 p-4">
              <p className="text-xs leading-5 text-blue-800">
                Pastikan informasi identitas Anda selalu benar dan sesuai
                dengan dokumen kependudukan.
              </p>
            </div>
          </div>

          {/* FORM CARD */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:col-span-2">
            <div className="border-b border-slate-100 pb-5">
              <h2 className="text-lg font-bold text-slate-900">
                Informasi Pribadi
              </h2>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                Perbarui informasi pribadi yang digunakan dalam
                pengajuan layanan administrasi desa.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* NAMA */}
                <div>
                  <label
                    htmlFor="nama"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Nama Lengkap
                  </label>

                  <input
                    id="nama"
                    type="text"
                    required
                    value={nama}
                    onChange={(e) => {
                      setNama(e.target.value);
                      setPesan("");
                    }}
                    placeholder="Masukkan nama lengkap"
                    className="form-input w-full"
                  />
                </div>

                {/* NIK */}
                <div>
                  <label
                    htmlFor="nik"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    NIK
                  </label>

                  <input
                    id="nik"
                    type="text"
                    inputMode="numeric"
                    required
                    minLength={16}
                    maxLength={16}
                    value={nik}
                    onChange={(e) => {
                      setNik(e.target.value.replace(/\D/g, "").slice(0, 16));
                      setPesan("");
                    }}
                    placeholder="16 digit NIK"
                    className="form-input w-full"
                  />

                  <p className="mt-1.5 text-xs text-slate-400">
                    {nik.length}/16 digit
                  </p>
                </div>

                {/* EMAIL */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Email
                  </label>

                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setPesan("");
                    }}
                    placeholder="contoh@email.com"
                    className="form-input w-full"
                  />
                </div>

                {/* TELEPON */}
                <div>
                  <label
                    htmlFor="telepon"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Nomor Telepon
                  </label>

                  <input
                    id="telepon"
                    type="tel"
                    required
                    value={telepon}
                    onChange={(e) => {
                      setTelepon(e.target.value);
                      setPesan("");
                    }}
                    placeholder="08xxxxxxxxxx"
                    className="form-input w-full"
                  />
                </div>
              </div>

              {/* ALAMAT */}
              <div>
                <label
                  htmlFor="alamat"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Alamat Lengkap
                </label>

                <textarea
                  id="alamat"
                  required
                  rows={4}
                  value={alamat}
                  onChange={(e) => {
                    setAlamat(e.target.value);
                    setPesan("");
                  }}
                  placeholder="Masukkan alamat lengkap"
                  className="form-input w-full resize-y"
                />
              </div>

              {/* NOTIFICATION */}
              {pesan && (
                <div
                  className={`rounded-xl p-4 text-sm leading-6 ${
                    pesan.includes("berhasil")
                      ? "border border-green-200 bg-green-50 text-green-700"
                      : "border border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  {pesan}
                </div>
              )}

              {/* ACTION */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-5 text-slate-400">
                  Pastikan seluruh data sudah benar sebelum disimpan.
                </p>

                <button
                  type="submit"
                  className="btn-primary w-full sm:w-auto"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* INFORMATION */}
        <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              i
            </div>

            <div>
              <h3 className="text-sm font-bold text-blue-900">
                Informasi Penyimpanan Data
              </h3>

              <p className="mt-1 text-sm leading-6 text-blue-800">
                Halaman profil saat ini masih menggunakan data simulasi
                dan state lokal. Penyimpanan permanen akan dihubungkan
                ke database pada tahap pengembangan backend.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-8 border-t border-slate-200 bg-white py-6">
        <div className="container-main text-center text-xs leading-5 text-slate-500 sm:text-sm">
          © 2026 E-SURAT DESA. Sistem Pelayanan Administrasi Desa.
        </div>
      </footer>
    </main>
  );
}
