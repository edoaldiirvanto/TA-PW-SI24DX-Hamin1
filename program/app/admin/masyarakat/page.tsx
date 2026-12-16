
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const dataMasyarakat = [
  {
    nik: "1871041505900001",
    nama: "Andi Saputra",
    email: "andi@gmail.com",
    telepon: "081234567801",
    alamat: "Jl. Merdeka No. 10, Bandar Lampung",
    tanggal: "10 Desember 2026",
    pengajuan: 3,
  },
  {
    nik: "1871041505900002",
    nama: "Siti Rahmawati",
    email: "siti@gmail.com",
    telepon: "081234567802",
    alamat: "Jl. Pahlawan No. 12, Bandar Lampung",
    tanggal: "11 Desember 2026",
    pengajuan: 5,
  },
  {
    nik: "1871041505900003",
    nama: "Dimas Pratama",
    email: "dimas@gmail.com",
    telepon: "081234567803",
    alamat: "Jl. Melati No. 5, Bandar Lampung",
    tanggal: "12 Desember 2026",
    pengajuan: 2,
  },
  {
    nik: "1871041505900004",
    nama: "Rina Amelia",
    email: "rina@gmail.com",
    telepon: "081234567804",
    alamat: "Jl. Kenanga No. 8, Bandar Lampung",
    tanggal: "13 Desember 2026",
    pengajuan: 4,
  },
  {
    nik: "1871041505900005",
    nama: "Rudi Hartono",
    email: "rudi@gmail.com",
    telepon: "081234567805",
    alamat: "Jl. Diponegoro No. 15, Bandar Lampung",
    tanggal: "14 Desember 2026",
    pengajuan: 1,
  },
];

export default function MasyarakatAdminPage() {
  const [pencarian, setPencarian] = useState("");
  const [detail, setDetail] = useState<(typeof dataMasyarakat)[number] | null>(
    null
  );

  const hasilFilter = useMemo(() => {
    return dataMasyarakat.filter(
      (item) =>
        item.nama.toLowerCase().includes(pencarian.toLowerCase()) ||
        item.nik.includes(pencarian) ||
        item.email.toLowerCase().includes(pencarian.toLowerCase())
    );
  }, [pencarian]);

  return (
    <main className="min-h-screen bg-slate-100 md:flex">
      <aside className="w-full bg-slate-950 text-white md:min-h-screen md:w-64 md:shrink-0">
        <div className="border-b border-slate-800 p-6">
          <h1 className="text-xl font-extrabold">E-SURAT DESA</h1>
          <p className="mt-1 text-xs text-slate-400">Panel Administrasi Desa</p>
        </div>

        <nav className="space-y-2 p-4">
          <Link href="/admin" className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">
            📊 Dashboard
          </Link>
          <Link href="/admin/permohonan" className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">
            📋 Data Permohonan
          </Link>
          <Link href="/admin/masyarakat" className="block rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold">
            👥 Data Masyarakat
          </Link>
          <Link href="/admin/layanan" className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">
            📄 Kelola Layanan
          </Link>
          <Link href="/admin/laporan" className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">
            📈 Laporan
          </Link>
        </nav>

        <div className="border-t border-slate-800 p-4">
          <Link href="/admin" className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">
            ← Dashboard
          </Link>
        </div>
      </aside>

      <section className="min-w-0 flex-1">
        <header className="border-b border-slate-200 bg-white px-6 py-5 md:px-8">
          <h2 className="text-xl font-extrabold text-slate-900">
            Data Masyarakat
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Informasi warga yang telah terdaftar dalam sistem.
          </p>
        </header>

        <div className="space-y-6 p-6 md:p-8">
          <div>
            <h3 className="text-2xl font-extrabold text-slate-900">
              Daftar Masyarakat
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Cari warga berdasarkan nama, NIK, atau alamat email.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">Total Masyarakat</p>
              <p className="mt-2 text-3xl font-extrabold text-slate-900">
                {dataMasyarakat.length}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">Total Pengajuan</p>
              <p className="mt-2 text-3xl font-extrabold text-blue-700">
                {dataMasyarakat.reduce((total, item) => total + item.pengajuan, 0)}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <input
              type="text"
              value={pencarian}
              onChange={(e) => setPencarian(e.target.value)}
              placeholder="Cari nama, NIK, atau email..."
              className="form-input w-full"
            />

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-4">Nama Masyarakat</th>
                    <th className="px-4 py-4">NIK</th>
                    <th className="px-4 py-4">Email</th>
                    <th className="px-4 py-4">Nomor Telepon</th>
                    <th className="px-4 py-4">Pengajuan</th>
                    <th className="px-4 py-4">Aksi</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {hasilFilter.map((item) => (
                    <tr key={item.nik} className="hover:bg-slate-50">
                      <td className="whitespace-nowrap px-4 py-4 font-semibold text-slate-800">
                        {item.nama}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                        {item.nik}
                      </td>
                      <td className="px-4 py-4 text-slate-600">{item.email}</td>
                      <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                        {item.telepon}
                      </td>
                      <td className="px-4 py-4">
                        <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                          {item.pengajuan} Pengajuan
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <button
                          type="button"
                          onClick={() => setDetail(item)}
                          className="font-semibold text-blue-700 hover:text-blue-900"
                        >
                          Detail
                        </button>
                      </td>
                    </tr>
                  ))}

                  {hasilFilter.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-4 py-10 text-center text-slate-500">
                        Data masyarakat tidak ditemukan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
            <p className="text-sm leading-6 text-blue-800">
              <strong>Informasi:</strong> Data masyarakat pada halaman ini
              merupakan data simulasi. Nantinya daftar warga akan diambil
              langsung dari akun yang melakukan registrasi.
            </p>
          </div>
        </div>
      </section>

      {detail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900">
                Detail Masyarakat
              </h3>
              <button
                type="button"
                onClick={() => setDetail(null)}
                className="text-2xl text-slate-400 hover:text-slate-700"
              >
                ×
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <p className="text-xs text-slate-500">Nama Lengkap</p>
                <p className="mt-1 font-semibold text-slate-900">{detail.nama}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">NIK</p>
                <p className="mt-1 font-semibold text-slate-900">{detail.nik}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Email</p>
                <p className="mt-1 font-semibold text-slate-900">{detail.email}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Nomor Telepon</p>
                <p className="mt-1 font-semibold text-slate-900">{detail.telepon}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Alamat</p>
                <p className="mt-1 font-semibold text-slate-900">{detail.alamat}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Tanggal Registrasi</p>
                <p className="mt-1 font-semibold text-slate-900">{detail.tanggal}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Jumlah Pengajuan</p>
                <p className="mt-1 font-semibold text-slate-900">{detail.pengajuan} Pengajuan</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setDetail(null)}
              className="btn-primary mt-7 w-full"
            >
              Tutup Detail
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
