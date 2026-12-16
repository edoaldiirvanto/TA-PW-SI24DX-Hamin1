
"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="flex min-h-screen bg-white">
      {/* BAGIAN KIRI */}
      <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 p-12 text-white lg:flex">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl" />

        <Link href="/" className="relative flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-2xl">
            🏛️
          </div>
          <div>
            <h1 className="text-xl font-extrabold">E-SURAT DESA</h1>
            <p className="text-xs tracking-widest text-blue-200">
              PELAYANAN DIGITAL
            </p>
          </div>
        </Link>

        <div className="relative max-w-lg">
          <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-5xl">
            📋
          </div>

          <h2 className="text-4xl font-extrabold leading-tight">
            Pelayanan Desa Lebih Mudah, Cepat, dan Transparan.
          </h2>

          <p className="mt-6 leading-8 text-blue-100">
            Akses layanan administrasi desa dalam satu platform.
            Ajukan surat, lengkapi persyaratan, dan pantau proses
            permohonan Anda dengan praktis.
          </p>

          <div className="mt-10 flex items-center gap-3">
            <div className="flex -space-x-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-blue-600 bg-blue-200">
                👤
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-blue-600 bg-indigo-200">
                👨
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-blue-600 bg-green-200">
                👩
              </div>
            </div>
            <p className="text-sm text-blue-100">
              Mendukung pelayanan masyarakat secara digital
            </p>
          </div>
        </div>

        <p className="relative text-xs text-blue-200">
          © 2026 E-SURAT DESA. Seluruh hak cipta dilindungi.
        </p>
      </section>

      {/* BAGIAN KANAN */}
      <section className="flex w-full items-center justify-center px-6 py-12 lg:w-1/2">
        <div className="w-full max-w-md">
          <Link
            href="/"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600"
          >
            <span>←</span> Kembali ke Beranda
          </Link>

          <div className="mb-8">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
              🔐
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Selamat Datang!
            </h2>

            <p className="mt-3 leading-7 text-slate-500">
              Silakan masuk menggunakan akun yang sudah terdaftar
              untuk mengakses layanan E-SURAT DESA.
            </p>
          </div>

          <form className="space-y-5">
            <div>
              <label
                htmlFor="identity"
                className="mb-2 block text-sm font-bold text-slate-700"
              >
                Email atau NIK
              </label>
              <input
                id="identity"
                type="text"
                placeholder="Masukkan email atau NIK"
                className="form-input"
                autoComplete="username"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-bold text-slate-700"
                >
                  Password
                </label>
                <button
                  type="button"
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                  Lupa password?
                </button>
              </div>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan password"
                  className="form-input pr-20"
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 hover:text-blue-600"
                >
                  {showPassword ? "Sembunyikan" : "Lihat"}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                id="remember"
                type="checkbox"
                className="h-4 w-4 rounded accent-blue-600"
              />
              <label htmlFor="remember" className="text-sm text-slate-500">
                Ingat saya
              </label>
            </div>

            <button
              type="button"
              className="w-full rounded-xl bg-blue-600 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              Masuk ke Akun →
            </button>
          </form>

          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs text-slate-400">BELUM MEMILIKI AKUN?</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <Link
            href="/register"
            className="flex w-full items-center justify-center rounded-xl border border-slate-200 py-3.5 font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
          >
            Daftar Akun Masyarakat
          </Link>

          <p className="mt-8 text-center text-xs leading-6 text-slate-400">
            Dengan masuk, Anda dapat mengakses layanan administrasi
            desa melalui sistem E-SURAT DESA.
          </p>
        </div>
      </section>
    </main>
  );
}
