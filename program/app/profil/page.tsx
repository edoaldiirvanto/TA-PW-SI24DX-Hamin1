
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

  function Field({
    label,
    value,
  }: {
    label: string;
    value: string;
  }) {
    return (
      <div>
        <p className="text-xs font-medium text-slate-500 sm:text-sm">
          {label}
        </p>
        <p className="mt-2 break-words text-sm font-semibold leading-6 text-slate-800 sm:text-base">
          {value || "-"}
        </p>
      </div>
    );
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

      {/* CONTENT */}
      <section className="container-main max-w-6xl py-8 sm:py-12">
        <div className="mb-8">
          <span className="inline-flex rounded-full bg-blue-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-blue-700">
            Pengaturan Akun
          </span>

          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Profil Masyarakat
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Lihat informasi identitas akun dan kelola data pribadi
            Anda melalui halaman profil.
          </p>
        </div>

        {/* PROFILE LAYOUT */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {/* PROFILE CARD */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-blue-50 bg-blue-100 text-3xl font-extrabold text-blue-800 sm:h-24 sm:w-24 sm:text-4xl">
                {nama.charAt(0).toUpperCase() || "M"}
              </div>

              <h2 className="mt-4 break-words text-lg font-bold text-slate-900">
                {nama}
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
                {nik}
              </p>
            </div>

            <div className="mt-5 rounded-xl bg-blue-50 p-4">
              <p className="text-xs leading-5 text-blue-800">
                Pastikan informasi identitas Anda selalu benar dan
                sesuai dengan dokumen kependudukan.
              </p>
            </div>
          </div>

          {/* PERSONAL INFORMATION */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:col-span-2">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Informasi Pribadi
                </h2>
                <p className="mt-1 text-sm leading-6 text-slate-500">
                  {modeEdit
                    ? "Silakan perbarui informasi pribadi Anda."
                    : "Informasi identitas yang terdaftar pada akun Anda."}
                </p>
              </div>

              {!modeEdit && (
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
              )}
            </div>

            {modeEdit ? (
              /* EDIT MODE */
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="nama" className="mb-2 block text-sm font-semibold text-slate-700">
                      Nama Lengkap
                    </label>
                    <input
                      id="nama"
                      required
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                      placeholder="Masukkan nama lengkap"
                      className="form-input w-full"
                    />
                  </div>

                  <div>
                    <label htmlFor="nik" className="mb-2 block text-sm font-semibold text-slate-700">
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
                      onChange={(e) =>
                        setNik(e.target.value.replace(/\D/g, "").slice(0, 16))
                      }
                      placeholder="16 digit NIK"
                      className="form-input w-full"
                    />
                    <p className="mt-1.5 text-xs text-slate-400">
                      {nik.length}/16 digit
                    </p>
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="contoh@email.com"
                      className="form-input w-full"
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
                      onChange={(e) => setTelepon(e.target.value)}
                      placeholder="08xxxxxxxxxx"
                      className="form-input w-full"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="alamat" className="mb-2 block text-sm font-semibold text-slate-700">
                    Alamat Lengkap
                  </label>
                  <textarea
                    id="alamat"
                    required
                    rows={4}
                    value={alamat}
                    onChange={(e) => setAlamat(e.target.value)}
                    placeholder="Masukkan alamat lengkap"
                    className="form-input w-full resize-y"
                  />
                </div>

                {pesan && (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {pesan}
                  </div>
                )}

                <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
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
              <div className="mt-6">
                <div className="grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
                  <Field label="Nama Lengkap" value={nama} />
                  <Field label="Nomor Induk Kependudukan" value={nik} />
                  <Field label="Alamat Email" value={email} />
                  <Field label="Nomor Telepon" value={telepon} />

                  <div className="sm:col-span-2">
                    <Field label="Alamat Lengkap" value={alamat} />
                  </div>
                </div>

                {pesan && (
                  <div className="mt-7 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                    ✓ {pesan}
                  </div>
                )}

                <div className="mt-7 border-t border-slate-100 pt-5">
                  <p className="text-xs leading-5 text-slate-400">
                    Terakhir diperbarui melalui simulasi frontend.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* INFORMATION */}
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
