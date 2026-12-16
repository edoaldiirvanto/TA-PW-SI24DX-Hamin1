
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const dataPermohonan = [
  {
    nomor: "SR-2026-021",
    nama: "Andi Saputra",
    nik: "1871041505900001",
    layanan: "Surat Keterangan Domisili",
    tanggal: "16 Desember 2026",
    status: "Menunggu",
  },
  {
    nomor: "SR-2026-020",
    nama: "Siti Rahmawati",
    nik: "1871041505900002",
    layanan: "Surat Keterangan Usaha",
    tanggal: "16 Desember 2026",
    status: "Diproses",
  },
  {
    nomor: "SR-2026-019",
    nama: "Dimas Pratama",
    nik: "1871041505900003",
    layanan: "Surat Keterangan Pindah",
    tanggal: "15 Desember 2026",
    status: "Selesai",
  },
  {
    nomor: "SR-2026-018",
    nama: "Rina Amelia",
    nik: "1871041505900004",
    layanan: "Surat Keterangan Tidak Mampu",
    tanggal: "15 Desember 2026",
    status: "Perlu Revisi",
  },
  {
    nomor: "SR-2026-017",
    nama: "Rudi Hartono",
    nik: "1871041505900005",
    layanan: "Surat Keterangan Kelahiran",
    tanggal: "14 Desember 2026",
    status: "Menunggu",
  },
];

const warnaStatus: Record<string, string> = {
  Menunggu: "bg-orange-100 text-orange-700",
  Diproses: "bg-blue-100 text-blue-700",
  Selesai: "bg-green-100 text-green-700",
  "Perlu Revisi": "bg-red-100 text-red-700",
};

export default function PermohonanAdminPage() {
  const [pencarian, setPencarian] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [detail, setDetail] = useState<(typeof dataPermohonan)[number] | null>(null);

  const hasilFilter = useMemo(() => {
    return dataPermohonan.filter((item) => {
      const cocokPencarian =
        item.nama.toLowerCase().includes(pencarian.toLowerCase()) ||
        item.nomor.toLowerCase().includes(pencarian.toLowerCase()) ||
        item.layanan.toLowerCase().includes(pencarian.toLowerCase());

      const cocokStatus =
        filterStatus === "Semua" || item.status === filterStatus;

      return cocokPencarian && cocokStatus;
    });
  }, [pencarian, filterStatus]);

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
          <Link href="/admin/permohonan" className="block rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold">
            📋 Data Permohonan
          </Link>
          <Link href="/admin/masyarakat" className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">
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
            Data Permohonan
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Kelola dan periksa pengajuan surat masyarakat.
          </p>
        </header>

        <div className="space-y-6 p-6 md:p-8">
          <div>
            <h3 className="text-2xl font-extrabold text-slate-900">
              Daftar Permohonan Surat
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Cari permohonan berdasarkan nama, nomor, atau jenis layanan.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["Semua", "Menunggu", "Diproses", "Selesai"].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setFilterStatus(status)}
                className={`rounded-xl border p-4 text-left transition ${
                  filterStatus === status
                    ? "border-blue-600 bg-blue-50"
                    : "border-slate-200 bg-white hover:border-blue-300"
                }`}
              >
                <p className="text-sm font-semibold text-slate-600">{status}</p>
                <p className="mt-2 text-2xl font-extrabold text-slate-900">
                  {status === "Semua"
                    ? dataPermohonan.length
                    : dataPermohonan.filter((item) => item.status === status).length}
                </p>
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row">
              <input
                type="text"
                value={pencarian}
                onChange={(e) => setPencarian(e.target.value)}
                placeholder="Cari nama, nomor permohonan, atau layanan..."
                className="form-input w-full flex-1"
              />

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="form-input w-full md:w-56"
              >
                <option value="Semua">Semua Status</option>
                <option value="Menunggu">Menunggu</option>
                <option value="Diproses">Diproses</option>
                <option value="Selesai">Selesai</option>
                <option value="Perlu Revisi">Perlu Revisi</option>
              </select>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-4">Nomor</th>
                    <th className="px-4 py-4">Pemohon</th>
                    <th className="px-4 py-4">Jenis Surat</th>
                    <th className="px-4 py-4">Tanggal</th>
                    <th className="px-4 py-4">Status</th>
                    <th className="px-4 py-4">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {hasilFilter.map((item) => (
                    <tr key={item.nomor} className="hover:bg-slate-50">
                      <td className="whitespace-nowrap px-4 py-4 font-semibold text-slate-700">
                        {item.nomor}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <p className="font-semibold text-slate-800">{item.nama}</p>
                        <p className="mt-1 text-xs text-slate-500">{item.nik}</p>
                      </td>
                      <td className="px-4 py-4 text-slate-600">{item.layanan}</td>
                      <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                        {item.tanggal}
                      </td>
                      <td className="px-4 py-4">
                        <span className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold ${warnaStatus[item.status]}`}>
                          {item.status}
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
                        Tidak ada permohonan yang sesuai dengan pencarian.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {detail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900">
                Detail Permohonan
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
                <p className="text-xs text-slate-500">Nomor Permohonan</p>
                <p className="mt-1 font-semibold text-slate-900">{detail.nomor}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Nama Pemohon</p>
                <p className="mt-1 font-semibold text-slate-900">{detail.nama}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">NIK</p>
                <p className="mt-1 font-semibold text-slate-900">{detail.nik}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Jenis Surat</p>
                <p className="mt-1 font-semibold text-slate-900">{detail.layanan}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Tanggal Pengajuan</p>
                <p className="mt-1 font-semibold text-slate-900">{detail.tanggal}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Status</p>
                <span className={`mt-2 inline-block rounded-full px-3 py-1.5 text-xs font-bold ${warnaStatus[detail.status]}`}>
                  {detail.status}
                </span>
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
