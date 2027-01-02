
"use client";

import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function RegisterPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [nama, setNama] = useState("");
  const [nik, setNik] = useState("");
  const [email, setEmail] = useState("");
  const [telepon, setTelepon] = useState("");
  const [alamat, setAlamat] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [agreement, setAgreement] = useState(false);
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);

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

  const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPesan("");

    if (nik.length !== 16 || !/^\d+$/.test(nik)) {
      setPesan("NIK harus terdiri dari 16 digit angka.");
      return;
    }

    if (password !== confirmPassword) {
      setPesan("Konfirmasi password tidak cocok.");
      return;
    }

    if (!agreement) {
      setPesan("Silakan centang persetujuan terlebih dahulu.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post("/api/auth/register", {
        nama,
        nik,
        email,
        telepon,
        alamat,
        password,
      });

      if (response.data.success) {
        router.push("/login");
      } else {
        setPesan(response.data.message);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setPesan(error.response?.data?.message || "Registrasi gagal.");
      } else {
        setPesan("Terjadi kesalahan. Silakan coba kembali.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen grid-cols-1 bg-white lg:grid-cols-2">

      {/* BAGIAN KIRI */}
      <section className="relative hidden min-w-0 grid-cols-1 overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 p-6 text-white xl:grid xl:grid-rows-[auto_1fr_auto] xl:p-8 2xl:p-10">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-indigo-400/20 blur-3xl" />

        {/* LOGO */}
        <Link href="/" className="relative w-fit">
          <h1 className="text-lg font-extrabold leading-tight">E-SURAT DESA</h1>
          <p className="text-[10px] leading-tight tracking-widest text-blue-200">
            PELAYANAN DIGITAL
          </p>
        </Link>

        {/* KONTEN */}
        <div className="relative flex flex-col justify-center py-4">
          <h2 className="text-2xl font-extrabold leading-tight 2xl:text-3xl">
            Mulai Akses Pelayanan Desa Secara Digital.
          </h2>

          <p className="mt-3 max-w-lg text-sm leading-6 text-blue-100">
            Buat akun E-SURAT DESA untuk menikmati kemudahan
            pengajuan surat, pengunggahan dokumen, dan pemantauan
            status permohonan secara online.
          </p>

          <div className="mt-4 space-y-2">
            {[
              "Pengajuan surat lebih praktis",
              "Pemantauan status permohonan",
              "Riwayat pengajuan tersimpan",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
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
      <section className="flex min-h-screen min-w-0 items-start justify-center px-5 py-8 sm:px-8 lg:px-10 xl:px-12">
        <div className="w-full max-w-md lg:max-w-2xl">

          <Link
            href="/"
            className="mb-7 inline-flex items-center text-sm font-semibold text-slate-500 transition hover:text-blue-600 sm:mb-8"
          >
            Kembali ke Beranda
          </Link>

          {/* HEADER FORM */}
          <div className="mb-6 sm:mb-7">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Buat Akun Baru
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base">
              Lengkapi data diri Anda untuk mulai menggunakan
              layanan administrasi desa.
            </p>
          </div>

          {/* FORM REGISTRASI */}
          <form
            onSubmit={handleRegister}
            className="grid grid-cols-1 gap-x-4 gap-y-3 lg:grid-cols-2"
          >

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
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                required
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
                value={nik}
                onChange={(e) => setNik(e.target.value)}
                required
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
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
                value={telepon}
                onChange={(e) => setTelepon(e.target.value)}
                required
              />
            </div>

            {/* ALAMAT */}
            <div className="min-w-0 sm:col-span-2">
              <label htmlFor="address" className="mb-2 block text-sm font-bold text-slate-700">
                Alamat Lengkap
              </label>
              <textarea
                id="address"
                rows={3}
                placeholder="Masukkan alamat sesuai domisili"
                className="form-input w-full min-w-0 resize-none"
                autoComplete="street-address"
                value={alamat}
                onChange={(e) => setAlamat(e.target.value)}
                required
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
                  minLength={8}
                  required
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
                  required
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
                    ? "Password cocok"
                    : "Password belum cocok"}
                </p>
              )}
            </div>

            {/* PERSETUJUAN */}
            <div className="flex items-start gap-3 pt-1 sm:col-span-2">
              <input
                id="agreement"
                type="checkbox"
                checked={agreement}
                onChange={(e) => setAgreement(e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 accent-blue-600"
              />

              <label htmlFor="agreement" className="text-sm leading-6 text-slate-500">
                Saya menyatakan bahwa data yang diberikan benar
                dan dapat dipertanggungjawabkan.
              </label>
            </div>

            {/* PESAN */}
            {pesan && (
              <p className="text-sm font-semibold text-red-600 sm:col-span-2">
                {pesan}
              </p>
            )}

            {/* TOMBOL DAFTAR */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-600 py-3.5 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
              
            >
              {loading ? "Memproses..." : "Daftar Akun"}
            </button>
          </form>

          {/* LOGIN LINK */}
          <p className="mt-7 text-center text-sm text-slate-500 sm:col-span-2">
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
