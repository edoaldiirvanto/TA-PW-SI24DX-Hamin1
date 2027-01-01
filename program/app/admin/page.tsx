"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api/axios";


type Permohonan = {
  id: string;
  nomor: string;
  status: string;
  createdAt: string;
  user: {
    email: string;
    profil: {
      nama: string;
    } | null;
  };
  layanan: {
    nama: string;
  };
};

export default function AdminPage() {

    const [statistik, setStatistik] = useState([
    {
      label: "Total Permohonan",
      angka: 0,
      keterangan: "Seluruh pengajuan",
      warna: "bg-blue-50 text-blue-700",
    },
    {
      label: "Menunggu Verifikasi",
      angka: 0,
      keterangan: "Perlu diperiksa",
      warna: "bg-orange-50 text-orange-700",
    },
    {
      label: "Sedang Diproses",
      angka: 0,
      keterangan: "Dalam pengerjaan",
      warna: "bg-purple-50 text-purple-700",
    },
    {
      label: "Selesai",
      angka: 0,
      keterangan: "Berhasil diterbitkan",
      warna: "bg-green-50 text-green-700",
    },
  ]);

  const [loadingStatistik, setLoadingStatistik] = useState(true);
  const [errorStatistik, setErrorStatistik] = useState("");

  const [permohonan, setPermohonan] = useState<Permohonan[]>([]);
  const [loadingPermohonan, setLoadingPermohonan] = useState(true);
  const [errorPermohonan, setErrorPermohonan] = useState("");
  const [admin, setAdmin] = useState({
  nama: "Admin Desa",
  email: "",
});

  const router = useRouter();

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
      router.replace("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout admin error:", error);
      alert("Logout gagal. Silakan coba lagi.");
    }
  };

    useEffect(() => {
    const getStatistik = async () => {
      try {
        const response = await api.get("/admin/statistik");

        setStatistik((data) =>
          data.map((item) => {
            if (item.label === "Total Permohonan") {
              return { ...item, angka: response.data.data.totalPengajuan };
            }

            if (item.label === "Menunggu Verifikasi") {
              return { ...item, angka: response.data.data.menunggu };
            }

            if (item.label === "Sedang Diproses") {
              return { ...item, angka: response.data.data.diproses };
            }

            if (item.label === "Selesai") {
              return { ...item, angka: response.data.data.selesai };
            }

            return item;
          }),
        );
            } catch (error) {
        console.error("Get statistik admin error:", error);
        setErrorStatistik("Gagal memuat statistik. Silakan coba lagi.");
      } finally {
        setLoadingStatistik(false);
      }
    };

    getStatistik();
  }, []);

  useEffect(() => {
  const getPermohonan = async () => {
    try {
      const response = await api.get("/admin/pengajuan");
      setPermohonan(response.data.data.slice(0, 4));
    } catch (error) {
      console.error("Get permohonan admin error:", error);
      setErrorPermohonan("Gagal memuat permohonan terbaru.");
    } finally {
      setLoadingPermohonan(false);
    }
  };

  getPermohonan();
}, []);

  useEffect(() => {
  const getAdmin = async () => {
    try {
      const response = await api.get("/auth/me");

      setAdmin({
        nama: response.data.user.nama ?? "Admin Desa",
        email: response.data.user.email,
      });
    } catch (error) {
      console.error("Get admin error:", error);
    }
  };

  getAdmin();
}, []);


  return (
    <main className="min-h-screen bg-slate-100 md:flex">
      <aside className="w-full bg-slate-950 text-white md:min-h-screen md:w-64 md:shrink-0">
        <div className="border-b border-slate-800 p-6">
          <h1 className="text-xl font-extrabold">E-SURAT DESA</h1>
          <p className="mt-1 text-xs text-slate-400">Panel Administrasi Desa</p>
        </div>

        <nav className="space-y-2 p-4">
          <Link
            href="/admin"
            className="block rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold"
          >
          Dashboard
          </Link>
          <Link
            href="/admin/permohonan"
            className="block rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-slate-800"
          >
          Data Permohonan
          </Link>
          <Link
            href="/admin/masyarakat"
            className="block rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-slate-800"
          >
          Data Masyarakat
          </Link>
          <Link
            href="/admin/layanan"
            className="block rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-slate-800"
          >
          Kelola Layanan
          </Link>
          <Link
            href="/admin/laporan"
            className="block rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-slate-800"
          >
          Laporan
          </Link>
        </nav>

        <div className="border-t border-slate-800 p-4 md:mt-8">
          <Link
            href="/"
            className="block rounded-xl px-4 py-3 text-sm text-slate-300 transition hover:bg-slate-800"
          >
            ← Kembali ke Website
          </Link>
          <button
            onClick={handleLogout}
            className="mt-2 block w-full rounded-xl px-4 py-3 text-left text-sm text-red-300 transition hover:bg-slate-800"
          >
            ↪ Keluar
          </button>
        </div>
      </aside>

      <section className="min-w-0 flex-1">
        <header className="flex flex-col justify-between gap-3 border-b border-slate-200 bg-white px-6 py-5 sm:flex-row sm:items-center md:px-8">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Dashboard Admin
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Ringkasan pelayanan administrasi desa.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-800">
              {admin.nama.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">{admin.nama}</p>
              <p className="text-xs text-slate-500">{admin.email}</p>
            </div>
          </div>
        </header>

        <div className="space-y-8 p-6 md:p-8">
          <div>
            <h3 className="text-2xl font-extrabold text-slate-900">
              Selamat Datang, Admin!
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Berikut ringkasan aktivitas pelayanan surat masyarakat.
            </p>
          </div>
          {errorStatistik && (
            <p className="mb-3 text-sm text-red-600">
              {errorStatistik}
            </p>
          )}
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {statistik.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-extrabold text-slate-900">
                    {loadingStatistik ? "..." : errorStatistik ? "-" : item.angka}
                  </span>
                </div>
                <h4 className="mt-5 font-bold text-slate-800">
                  {item.label}
                </h4>
                <p className="mt-1 text-sm text-slate-500">
                  {item.keterangan}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Permohonan Terbaru
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Daftar contoh permohonan dari masyarakat.
                </p>
              </div>
              <Link
                href="/admin/permohonan"
                className="text-sm font-bold text-blue-700 hover:text-blue-900"
              >
                Lihat Semua →
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Nomor</th>
                    <th className="px-6 py-4">Pemohon</th>
                    <th className="px-6 py-4">Jenis Surat</th>
                    <th className="px-6 py-4">Tanggal</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loadingPermohonan ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                    Memuat permohonan terbaru...
                  </td>
                </tr>
              ) : errorPermohonan ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-red-600">
                    {errorPermohonan}
                  </td>
                </tr>
              ) : permohonan.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                    Belum ada permohonan.
                  </td>
                </tr>
              ) : (
                permohonan.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="whitespace-nowrap px-6 py-4 font-semibold text-slate-700">
                        {item.nomor}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-800">
                        {item.user.profil?.nama ?? item.user.email}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {item.layanan.nama}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                        {new Date(item.createdAt).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold ${
                            item.status === "MENUNGGU"
                              ? "bg-orange-100 text-orange-700"
                              : item.status === "DIPROSES"
                                ? "bg-blue-100 text-blue-700"
                                : item.status === "SELESAI"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-red-100 text-red-700"
                          }`}
                        >
                          {item.status === "MENUNGGU"
                            ? "Menunggu"
                            : item.status === "DIPROSES"
                              ? "Diproses"
                              : item.status === "SELESAI"
                                ? "Selesai"
                                : "Perlu Revisi"}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
                  {permohonan.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-6 text-center text-slate-500">
                        Belum ada permohonan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
            <h3 className="font-bold text-blue-900">
              Informasi Sistem
            </h3>
            <p className="mt-2 text-sm leading-6 text-blue-800">
              Dashboard ini masih menggunakan data simulasi untuk tahap
              pengembangan frontend. Selanjutnya data permohonan, statistik,
              dan status pelayanan akan dihubungkan dengan database melalui
              API backend.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
