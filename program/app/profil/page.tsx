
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

  const [modeEdit, setModeEdit] = useState(false);
  const [pesan, setPesan] = useState("");

  const [dataAwal, setDataAwal] = useState({
    nama: "Budi Santoso",
    nik: "1871041505900001",
    email: "budi@gmail.com",
    telepon: "081234567890",
    alamat: "Jl. Merdeka No. 10, Bandar Lampung",
  });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (nik.length !== 16) {
      setPesan("NIK harus terdiri dari 16 digit angka.");
      return;
    }

    setDataAwal({ nama, nik, email, telepon, alamat });
    setModeEdit(false);
    setPesan("Profil berhasil diperbarui dalam simulasi frontend.");
  }

  function handleBatal() {
    setNama(dataAwal.nama);
    setNik(dataAwal.nik);
    setEmail(dataAwal.email);
    setTelepon(dataAwal.telepon);
    setAlamat(dataAwal.alamat);
    setModeEdit(false);
    setPesan("");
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
            className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-blue-700 sm:px-4 sm:text-sm"
          >
            ← Kembali ke Dashboard
          </Link>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <section className="container-main max-w-5xl py-8 sm:py-12">
        {/* PAGE TITLE */}
        <div className="mb-8">
          <span className="inline-flex rounded-full bg-blue-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
            Pengaturan Akun
          </span>

          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Profil Saya
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
            Informasi identitas dan data pribadi akun masyarakat
            yang terdaftar pada sistem E-SURAT DESA.
          </p>
        </div>

        {/* PROFILE CARD */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* PROFILE HEADER */}
          <div className="border-b border-slate-100 bg-gradient-to-r from-blue-50 to-white p-5 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-blue-100 text-3xl font-extrabold text-blue-800 shadow-sm sm:h-24 sm:w-24 sm:text-4xl">
                {nama.charAt(0).toUpperCase() || "M"}
              </div>

              <div className="min-w-0">
                <h2 className="break-words text-xl font-extrabold text-slate-900 sm:text-2xl">
                  {nama || "Nama Masyarakat"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Masyarakat
                </p>

                <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1.5 text-xs font-bold text-green-700">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  Akun Terdaftar
                </span>
              </div>
            </div>
          </div>

          {/* PROFILE INFORMATION / EDIT FORM */}
          <div className="p-5 sm:p-8">
            <div className="mb-7">
              <h3 className="text-lg font-bold text-slate-900">
                {modeEdit ? "Edit Informasi Pribadi" : "Informasi Data Diri"}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {modeEdit
                  ? "Silakan perbarui informasi data diri Anda."
                  : "Berikut merupakan informasi identitas yang terdaftar pada akun Anda."}
              </p>
            </div>

            {modeEdit ? (
              /* EDIT MODE */
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="nama" className="mb-2 block text-sm font-semibold text-slate-700">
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
                      className="form-input w-full"
                      placeholder="Masukkan nama lengkap"
                    />
                  </div>

                  <div>
                    <label htmlFor="nik" className="mb-2 block text-sm font-semibold text-slate-700">
                      Nomor Induk Kependudukan (NIK)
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
                      className="form-input w-full"
                      placeholder="Masukkan 16 digit NIK"
                    />
                    <p className="mt-1 text-xs text-slate-400">
                      {nik.length}/16 digit
                    </p>
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">
                      Alamat Email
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
                      className="form-input w-full"
                      placeholder="contoh@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="telepon" className="mb-2 block text-sm font-semibold text-slate-700">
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
                      className="form-input w-full"
                      placeholder="08xxxxxxxxxx"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="alamat" className="mb-2 block text-sm font-semibold text-slate-700">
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
                      className="form-input w-full resize-y"
                      placeholder="Masukkan alamat lengkap"
                    />
                  </div>
                </div>

                {pesan && (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {pesan}
                  </div>
                )}

                <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={handleBatal}
                    className="w-full rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 sm:w-auto"
                  >
                    Batal
                  </button>

                  <button
                    type="submit"
                    className="btn-primary w-full sm:w-auto"
                  >
                    Simpan Perubahan
                  </button>
                </div>
              </form>
            ) : (
              /* VIEW MODE */
              <>
                <div className="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium text-slate-500 sm:text-sm">
                      Nama Lengkap
                    </p>
                    <p className="mt-2 break-words text-sm font-bold text-slate-800 sm:text-base">
                      {nama}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500 sm:text-sm">
                      Nomor Induk Kependudukan (NIK)
                    </p>
                    <p className="mt-2 break-all text-sm font-bold text-slate-800 sm:text-base">
                      {nik}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500 sm:text-sm">
                      Alamat Email
                    </p>
                    <p className="mt-2 break-words text-sm font-bold text-slate-800 sm:text-base">
                      {email}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500 sm:text-sm">
                      Nomor Telepon
                    </p>
                    <p className="mt-2 break-words text-sm font-bold text-slate-800 sm:text-base">
                      {telepon}
                    </p>
                  </div>

                  <div className="sm:col-span-2">
                    <p className="text-xs font-medium text-slate-500 sm:text-sm">
                      Alamat Lengkap
                    </p>
                    <p className="mt-2 break-words text-sm font-bold leading-7 text-slate-800 sm:text-base">
                      {alamat}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-5 text-slate-400">
                    Pastikan data diri Anda selalu sesuai dengan
                    dokumen kependudukan.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setPesan("");
                      setModeEdit(true);
                    }}
                    className="btn-primary w-full sm:w-auto"
                  >
                    ✎ Edit Profil
                  </button>
                </div>

                {pesan && (
                  <div className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                    ✓ {pesan}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* INFORMATION NOTE */}
        <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-700">
              i
            </div>

            <div>
              <h3 className="text-sm font-bold text-blue-900">
                Informasi Penyimpanan Data
              </h3>
              <p className="mt-1 text-sm leading-6 text-blue-800">
                Data profil saat ini masih menggunakan simulasi
                frontend. Penyimpanan permanen akan dihubungkan
                dengan database pada tahap pengembangan backend.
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
