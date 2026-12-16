
"use client";

import Link from "next/link";
import { useState } from "react";

export default function ProfilPage() {
  const [nama, setNama] = useState("Budi Santoso");
  const [nik, setNik] = useState("1871041505900001");
  const [email, setEmail] = useState("budi@gmail.com");
  const [telepon, setTelepon] = useState("081234567890");
  const [alamat, setAlamat] = useState("Jl. Merdeka No. 10, Bandar Lampung");
  const [pesan, setPesan] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPesan("Perubahan profil berhasil disimpan dalam simulasi frontend.");
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="container-main flex items-center justify-between py-5">
          <Link href="/" className="text-xl font-extrabold text-blue-800">
            E-SURAT DESA
          </Link>
          <Link
            href="/dashboard"
            className="text-sm font-semibold text-slate-600 hover:text-blue-700"
          >
            ← Kembali ke Dashboard
          </Link>
        </div>
      </header>

      <section className="container-main max-w-4xl py-12">
        <div className="mb-8">
          <span className="text-sm font-bold uppercase tracking-wider text-blue-700">
            Pengaturan Akun
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900">
            Profil Masyarakat
          </h1>
          <p className="mt-3 text-slate-600">
            Periksa dan perbarui informasi identitas akun Anda.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-1">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-4xl font-bold text-blue-800">
                {nama.charAt(0).toUpperCase()}
              </div>
              <h2 className="mt-4 text-lg font-bold text-slate-900">
                {nama}
              </h2>
              <p className="mt-1 text-sm text-slate-500">Masyarakat</p>
              <span className="mt-4 rounded-full bg-green-100 px-4 py-2 text-xs font-bold text-green-700">
                Akun Terdaftar
              </span>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <p className="text-xs text-slate-500">Nomor Induk Kependudukan</p>
              <p className="mt-1 break-all text-sm font-semibold text-slate-800">
                {nik}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-2">
            <h2 className="text-lg font-bold text-slate-900">
              Informasi Pribadi
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Perbarui data profil masyarakat.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Nama Lengkap
                </label>
                <input
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  className="form-input w-full"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  NIK
                </label>
                <input
                  required
                  value={nik}
                  maxLength={16}
                  minLength={16}
                  onChange={(e) => setNik(e.target.value.replace(/\D/g, ""))}
                  className="form-input w-full"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
                  className="form-input w-full"
                />
              </div>

              {pesan && (
                <div className="rounded-xl bg-green-50 p-4 text-sm text-green-700">
                  {pesan}
                </div>
              )}

              <button type="submit" className="btn-primary w-full sm:w-auto">
                Simpan Perubahan
              </button>
            </form>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5">
          <p className="text-sm leading-6 text-blue-800">
            <strong>Catatan:</strong> Informasi profil saat ini masih
            menggunakan data simulasi dan state lokal. Penyimpanan permanen
            akan dihubungkan ke database pada tahap backend.
          </p>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="container-main text-center text-sm text-slate-500">
          © 2026 E-SURAT DESA. Sistem Pelayanan Administrasi Desa.
        </div>
      </footer>
    </main>
  );
}
