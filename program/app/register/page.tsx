
"use client";

import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const getPasswordStrength = () => {
    if (!password) return { label: "", color: "", width: "0%" };

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) {
      return { label: "Lemah", color: "bg-red-500", width: "35%" };
    }

    if (score <= 3) {
      return { label: "Sedang", color: "bg-yellow-500", width: "65%" };
    }

    return { label: "Kuat", color: "bg-green-500", width: "100%" };
  };

  const strength = getPasswordStrength();

  return (
    <main className="grid min-h-screen grid-cols-1 bg-white lg:grid-cols-2">

      {/* BAGIAN KIRI */}
      <section className="relative hidden min-w-0 flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 p-8 text-white xl:flex xl:p-10 2xl:p-14">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl" />

        {/* LOGO */}
        <Link href="/" className="relative flex w-fit items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 text-2xl">
            🏛️
          </div>

          <div>
            <h1 className="text-xl font-extrabold">E-SURAT DESA</h1>
            <p className="text-xs tracking-widest text-blue-200">
              PELAYANAN DIGITAL
            </p>
          </div>
        </Link>

        {/* KONTEN */}
        <div className="relative my-10 max-w-xl">
          <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-4xl">
            📝
          </div>

          <h2 className="text-3xl font-extrabold leading-tight 2xl:text-4xl">
            Mulai Akses Pelayanan Desa Secara Digital.
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-8 text-blue-100 2xl:text-base">
            Buat akun E-SURAT DESA untuk menikmati kemudahan
            pengajuan surat, pengunggahan dokumen, dan pemantauan
            status permohonan secara online.
          </p>

          <div className="mt-8 space-y-4">
            {[
              "Pengajuan surat lebih praktis",
              "Pemantauan status permohonan",
              "Riwayat pengajuan tersimpan",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-sm">
                  ✓
                </span>
                <span className="text-sm text-blue-100">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* COPYRIGHT */}
        <p className="relative text-xs text-blue-200">
          © 2026 E-SURAT DESA. Seluruh hak cipta dilindungi.
        </p>
      </section>

      {/* BAGIAN KANAN */}
      <section className="flex min-h-screen min-w-0 items-center justify-center px-5 py-8 sm:px-8 lg:px-10 xl:px-12">
        <div className="w-full max-w-lg">

          <Link
            href="/"
            className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600 sm:mb-8"
          >
            ← Kembali ke Beranda
          </Link>

          {/* HEADER FORM */}
          <div className="mb-6 sm:mb-7">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl sm:h-14 sm:w-14 sm:rounded-2xl">
              👤
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Buat Akun Baru
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base">
              Lengkapi data diri Anda untuk mulai menggunakan
              layanan administrasi desa.
            </p>
          </div>

          {/* FORM REGISTRASI */}
          <form className="space-y-4 sm:space-y-5">

            {/* NAMA */}
            <div className="min-w-0">
              <label htmlFor="name" className="mb-2 block text-sm font-bold text-slate-700">
                Nama Lengkap
              </label>
              <input
                id="name"
                type="text"
                placeholder="Masukkan nama sesuai KTP"
                className="form-input w-full min-w-0"
                autoComplete="name"
              />
            </div>

            {/* NIK */}
            <div className="min-w-0">
              <label htmlFor="nik" className="mb-2 block text-sm font-bold text-slate-700">
                Nomor Induk Kependudukan (NIK)
              </label>
              <input
                id="nik"
                type="text"
                inputMode="numeric"
                maxLength={16}
                placeholder="Masukkan 16 digit NIK"
                className="form-input w-full min-w-0"
              />
            </div>

            {/* EMAIL */}
            <div className="min-w-0">
              <label htmlFor="email" className="mb-2 block text-sm font-bold text-slate-700">
                Email Aktif
              </label>
              <input
                id="email"
                type="email"
                placeholder="contoh@email.com"
                className="form-input w-full min-w-0"
                autoComplete="email"
              />
            </div>

            {/* NOMOR TELEPON */}
            <div className="min-w-0">
              <label htmlFor="phone" className="mb-2 block text-sm font-bold text-slate-700">
                Nomor WhatsApp
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="08xxxxxxxxxx"
                className="form-input w-full min-w-0"
                autoComplete="tel"
              />
            </div>

            {/* ALAMAT */}
            <div className="min-w-0">
              <label htmlFor="address" className="mb-2 block text-sm font-bold text-slate-700">
                Alamat Lengkap
              </label>
              <textarea
                id="address"
                rows={3}
                placeholder="Masukkan alamat sesuai domisili"
                className="form-input w-full min-w-0 resize-none"
                autoComplete="street-address"
              />
            </div>

            {/* PASSWORD */}
            <div className="min-w-0">
              <label htmlFor="password" className="mb-2 block text-sm font-bold text-slate-700">
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Minimal 8 karakter"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-input w-full min-w-0 pr-24"
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 transition hover:text-blue-600"
                >
                  {showPassword ? "Sembunyikan" : "Lihat"}
                </button>
              </div>

              {password && (
                <div className="mt-3">
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all ${strength.color}`}
                      style={{ width: strength.width }}
                    />
                  </div>

                  <p
                    className={`mt-2 text-xs font-bold ${
                      strength.label === "Lemah"
                        ? "text-red-600"
                        : strength.label === "Sedang"
                          ? "text-yellow-600"
                          : "text-green-600"
                    }`}
                  >
                    Kekuatan password: {strength.label}
                  </p>
                </div>
              )}
            </div>

            {/* KONFIRMASI PASSWORD */}
            <div className="min-w-0">
              <label htmlFor="confirmPassword" className="mb-2 block text-sm font-bold text-slate-700">
                Konfirmasi Password
              </label>

              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Masukkan ulang password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="form-input w-full min-w-0 pr-24"
                  autoComplete="new-password"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 transition hover:text-blue-600"
                >
                  {showConfirmPassword ? "Sembunyikan" : "Lihat"}
                </button>
              </div>

              {confirmPassword && (
                <p
                  className={`mt-2 text-xs font-semibold ${
                    password === confirmPassword
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {password === confirmPassword
                    ? "✓ Password cocok"
                    : "✕ Password belum cocok"}
                </p>
              )}
            </div>

            {/* PERSETUJUAN */}
            <div className="flex items-start gap-3 pt-1">
              <input
                id="agreement"
                type="checkbox"
                className="mt-1 h-4 w-4 shrink-0 accent-blue-600"
              />

              <label htmlFor="agreement" className="text-sm leading-6 text-slate-500">
                Saya menyatakan bahwa data yang diberikan benar
                dan dapat dipertanggungjawabkan.
              </label>
            </div>

            {/* TOMBOL DAFTAR */}
            <button
              type="button"
              className="w-full rounded-xl bg-blue-600 py-3.5 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 sm:py-4"
            >
              Daftar Akun →
            </button>
          </form>

          {/* LOGIN LINK */}
          <p className="mt-7 text-center text-sm text-slate-500">
            Sudah memiliki akun?{" "}
            <Link href="/login" className="font-bold text-blue-600 transition hover:text-blue-700">
              Masuk di sini
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
