
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";


export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");
  const [pesanError, setPesanError] = useState("");
  const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setPesanError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          identity,
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setPesanError(result.message || "Login gagal.");
        return;
      }

      if (result.user.role === "MASYARAKAT") {
        router.push("/dashboard");
      } else if (result.user.role === "ADMIN_DESA") {
        router.push("/admin");
      } else {
        setPesanError("Role akun tidak dikenali.");
      }
    } catch {
      setPesanError("Tidak dapat terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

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
            📋
          </div>

          <h2 className="text-3xl font-extrabold leading-tight 2xl:text-4xl">
            Pelayanan Desa Lebih Mudah, Cepat, dan Transparan.
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-8 text-blue-100 2xl:text-base">
            Akses layanan administrasi desa dalam satu platform.
            Ajukan surat, lengkapi persyaratan, dan pantau proses
            permohonan Anda dengan praktis.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex shrink-0 -space-x-2">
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

            <p className="text-xs leading-6 text-blue-100 sm:text-sm">
              Mendukung pelayanan masyarakat secara digital
            </p>
          </div>
        </div>

        {/* COPYRIGHT */}
        <p className="relative text-xs text-blue-200">
          © 2026 E-SURAT DESA. Seluruh hak cipta dilindungi.
        </p>
      </section>

      {/* BAGIAN KANAN */}
      <section className="flex min-h-screen min-w-0 items-center justify-center px-5 py-8 sm:px-8 lg:px-10 xl:px-12">
        <div className="w-full max-w-md">

          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600 sm:mb-10"
          >
            <span>←</span> Kembali ke Beranda
          </Link>

          {/* HEADER FORM */}
          <div className="mb-7 sm:mb-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl sm:h-14 sm:w-14 sm:rounded-2xl">
              🔐
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Selamat Datang!
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base">
              Silakan masuk menggunakan akun yang sudah terdaftar
              untuk mengakses layanan E-SURAT DESA.
            </p>
          </div>

          {/* FORM LOGIN */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="min-w-0">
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
              className="form-input w-full min-w-0"
              autoComplete="username"
              value={identity}
              onChange={(e) => setIdentity(e.target.value)}
              />
            </div>

            <div className="min-w-0">
              <div className="mb-2 flex items-center justify-between gap-3">
                <label
                  htmlFor="password"
                  className="text-sm font-bold text-slate-700"
                >
                  Password
                </label>

                <button
                  type="button"
                  className="shrink-0 text-xs font-semibold text-blue-600 transition hover:text-blue-700"
                >
                  Lupa password?
                </button>
              </div>

              <div className="relative">
                <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Masukkan password"
                className="form-input w-full min-w-0 pr-24"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 transition hover:text-blue-600"
                >
                  {showPassword ? "Sembunyikan" : "Lihat"}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                id="remember"
                type="checkbox"
                className="h-4 w-4 shrink-0 rounded accent-blue-600"
              />

              <label
                htmlFor="remember"
                className="text-sm text-slate-500"
              >
                Ingat saya
              </label>
            </div>

            {pesanError && (
              <p
                className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600"
                role="alert"
              >
                {pesanError}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-600 py-3.5 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 sm:py-4"
            >
              {loading ? "Memproses..." : "Masuk ke Akun →"}
            </button>
          </form>

          {/* PEMBATAS */}
          <div className="my-7 flex items-center gap-4 sm:my-8">
            <div className="h-px flex-1 bg-slate-200" />

            <span className="shrink-0 text-[10px] font-semibold tracking-wide text-slate-400 sm:text-xs">
              BELUM MEMILIKI AKUN?
            </span>

            <div className="h-px flex-1 bg-slate-200" />
          </div>

          {/* REGISTER */}
          <Link
            href="/register"
            className="flex w-full items-center justify-center rounded-xl border border-slate-200 px-4 py-3.5 text-center text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
          >
            Daftar Akun Masyarakat
          </Link>

          <p className="mt-7 text-center text-xs leading-6 text-slate-400">
            Dengan masuk, Anda dapat mengakses layanan administrasi
            desa melalui sistem E-SURAT DESA.
          </p>
        </div>
      </section>
    </main>
  );
}
