
"use client";

import Link from "next/link";
import { useState } from "react";

type Layanan = {
  id: number;
  nama: string;
  deskripsi: string;
  estimasi: string;
  persyaratan: string;
  aktif: boolean;
};

const dataAwal: Layanan[] = [
  {
    id: 1,
    nama: "Surat Keterangan Pindah",
    deskripsi: "Layanan administrasi perpindahan penduduk.",
    estimasi: "1–2 Hari Kerja",
    persyaratan: "Fotokopi KTP, Kartu Keluarga, dan surat pengantar RT.",
    aktif: true,
  },
  {
    id: 2,
    nama: "Surat Keterangan Domisili",
    deskripsi: "Keterangan resmi tempat tinggal masyarakat.",
    estimasi: "1 Hari Kerja",
    persyaratan: "Fotokopi KTP, Kartu Keluarga, dan surat pengantar RT.",
    aktif: true,
  },
  {
    id: 3,
    nama: "Surat Keterangan Tidak Mampu",
    deskripsi: "Keterangan kondisi ekonomi masyarakat.",
    estimasi: "1–2 Hari Kerja",
    persyaratan: "Fotokopi KTP, Kartu Keluarga, dan surat pengantar RT.",
    aktif: true,
  },
  {
    id: 4,
    nama: "Surat Keterangan Usaha",
    deskripsi: "Keterangan kepemilikan kegiatan usaha.",
    estimasi: "1–2 Hari Kerja",
    persyaratan: "Fotokopi KTP, Kartu Keluarga, dan keterangan usaha.",
    aktif: true,
  },
  {
    id: 5,
    nama: "Surat Keterangan Kelahiran",
    deskripsi: "Keterangan peristiwa kelahiran.",
    estimasi: "1–2 Hari Kerja",
    persyaratan: "Fotokopi KTP orang tua dan surat keterangan kelahiran.",
    aktif: true,
  },
  {
    id: 6,
    nama: "Surat Keterangan Kematian",
    deskripsi: "Keterangan peristiwa kematian penduduk.",
    estimasi: "1–2 Hari Kerja",
    persyaratan: "Fotokopi KTP, Kartu Keluarga, dan surat keterangan kematian.",
    aktif: true,
  },
];

export default function KelolaLayananPage() {
  const [layanan, setLayanan] = useState(dataAwal);
  const [detail, setDetail] = useState<Layanan | null>(null);
  const [edit, setEdit] = useState<Layanan | null>(null);
  const [pesan, setPesan] = useState("");

  function ubahStatus(id: number) {
    setLayanan((sebelumnya) =>
      sebelumnya.map((item) =>
        item.id === id ? { ...item, aktif: !item.aktif } : item
      )
    );
    setPesan("Status layanan berhasil diperbarui dalam simulasi.");
  }

  function simpanPerubahan(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!edit) return;

    setLayanan((sebelumnya) =>
      sebelumnya.map((item) => (item.id === edit.id ? edit : item))
    );

    setEdit(null);
    setPesan("Informasi layanan berhasil diperbarui dalam simulasi.");
  }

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
          <Link href="/admin/masyarakat" className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-slate-800">
            👥 Data Masyarakat
          </Link>
          <Link href="/admin/layanan" className="block rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold">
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
            Kelola Layanan
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Atur informasi dan ketersediaan layanan administrasi desa.
          </p>
        </header>

        <div className="space-y-6 p-6 md:p-8">
          <div>
            <h3 className="text-2xl font-extrabold text-slate-900">
              Daftar Layanan Surat
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Informasi layanan yang tersedia untuk masyarakat.
            </p>
          </div>

          {pesan && (
            <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
              {pesan}
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {layanan.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                    📄
                  </div>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                      item.aktif
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {item.aktif ? "Aktif" : "Nonaktif"}
                  </span>
                </div>

                <h4 className="mt-5 font-bold text-slate-900">
                  {item.nama}
                </h4>

                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">
                  {item.deskripsi}
                </p>

                <div className="mt-4 border-t border-slate-100 pt-4">
                  <p className="text-xs text-slate-500">Estimasi proses</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {item.estimasi}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setDetail(item)}
                    className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Detail
                  </button>

                  <button
                    type="button"
                    onClick={() => setEdit({ ...item })}
                    className="flex-1 rounded-lg bg-blue-700 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                  >
                    Edit
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => ubahStatus(item.id)}
                  className={`mt-3 w-full rounded-lg px-3 py-2 text-sm font-semibold ${
                    item.aktif
                      ? "bg-red-50 text-red-700 hover:bg-red-100"
                      : "bg-green-50 text-green-700 hover:bg-green-100"
                  }`}
                >
                  {item.aktif ? "Nonaktifkan Layanan" : "Aktifkan Layanan"}
                </button>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
            <p className="text-sm leading-6 text-blue-800">
              <strong>Catatan:</strong> Data layanan dan perubahan status
              masih disimpan sementara di state frontend. Persyaratan dan SOP
              perlu disesuaikan dengan ketentuan desa yang menjadi lokasi
              penerapan.
            </p>
          </div>
        </div>
      </section>

      {detail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900">
                Detail Layanan
              </h3>
              <button
                type="button"
                onClick={() => setDetail(null)}
                className="text-2xl text-slate-400"
              >
                ×
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <p className="text-xs text-slate-500">Nama Layanan</p>
                <p className="mt-1 font-semibold text-slate-900">{detail.nama}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Deskripsi</p>
                <p className="mt-1 text-sm text-slate-700">{detail.deskripsi}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Persyaratan</p>
                <p className="mt-1 text-sm text-slate-700">{detail.persyaratan}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Estimasi</p>
                <p className="mt-1 font-semibold text-slate-900">{detail.estimasi}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setDetail(null)}
              className="btn-primary mt-7 w-full"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {edit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <form
            onSubmit={simpanPerubahan}
            className="w-full max-w-lg space-y-5 rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900">
                Edit Informasi Layanan
              </h3>
              <button
                type="button"
                onClick={() => setEdit(null)}
                className="text-2xl text-slate-400"
              >
                ×
              </button>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Nama Layanan
              </label>
              <input
                required
                value={edit.nama}
                onChange={(e) => setEdit({ ...edit, nama: e.target.value })}
                className="form-input w-full"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Deskripsi
              </label>
              <textarea
                required
                rows={3}
                value={edit.deskripsi}
                onChange={(e) => setEdit({ ...edit, deskripsi: e.target.value })}
                className="form-input w-full"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Persyaratan
              </label>
              <textarea
                required
                rows={3}
                value={edit.persyaratan}
                onChange={(e) =>
                  setEdit({ ...edit, persyaratan: e.target.value })
                }
                className="form-input w-full"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Estimasi Proses
              </label>
              <input
                required
                value={edit.estimasi}
                onChange={(e) => setEdit({ ...edit, estimasi: e.target.value })}
                className="form-input w-full"
              />
            </div>

            <button type="submit" className="btn-primary w-full">
              Simpan Perubahan
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
