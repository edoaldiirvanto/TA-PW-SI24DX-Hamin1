
import Link from "next/link";

const statistik = [
  {
    label: "Total Pengajuan",
    jumlah: "05",
    keterangan: "Seluruh permohonan",
    icon: "📋",
    warna: "bg-blue-50 text-blue-600",
  },
  {
    label: "Dalam Proses",
    jumlah: "02",
    keterangan: "Sedang diperiksa",
    icon: "⏳",
    warna: "bg-yellow-50 text-yellow-600",
  },
  {
    label: "Selesai",
    jumlah: "02",
    keterangan: "Surat telah diterbitkan",
    icon: "✓",
    warna: "bg-green-50 text-green-600",
  },
  {
    label: "Perlu Perbaikan",
    jumlah: "01",
    keterangan: "Periksa kembali dokumen",
    icon: "⚠️",
    warna: "bg-red-50 text-red-600",
  },
];

const pengajuan = [
  {
    nomor: "SR-2026-001",
    layanan: "Surat Domisili",
    tanggal: "15 Desember 2026",
    status: "Diproses",
    warna: "bg-yellow-50 text-yellow-700",
  },
  {
    nomor: "SR-2026-002",
    layanan: "Surat Keterangan Usaha",
    tanggal: "12 Desember 2026",
    status: "Selesai",
    warna: "bg-green-50 text-green-700",
  },
  {
    nomor: "SR-2026-003",
    layanan: "Surat Pindah",
    tanggal: "10 Desember 2026",
    status: "Perlu Perbaikan",
    warna: "bg-red-50 text-red-700",
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* SIDEBAR */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 border-r border-slate-100 bg-white lg:flex lg:flex-col">
        <Link href="/" className="flex h-[76px] items-center gap-3 border-b border-slate-100 px-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-xl text-white">
            🏛️
          </div>
          <div>
            <h1 className="font-extrabold text-slate-900">E-SURAT DESA</h1>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
              Masyarakat
            </p>
          </div>
        </Link>

        <div className="flex-1 px-4 py-7">
          <p className="mb-4 px-3 text-[10px] font-extrabold uppercase tracking-[2px] text-slate-400">
            Menu Utama
          </p>

          <nav className="space-y-2">
            <Link
              href="/dashboard"
              className="flex items-center gap-3 rounded-xl bg-blue-50 px-4 py-3 font-bold text-blue-700"
            >
              <span>▦</span> Dashboard
            </Link>

            <Link
              href="/layanan"
              className="flex items-center gap-3 rounded-xl px-4 py-3 font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
            >
              <span>📋</span> Ajukan Surat
            </Link>

            <Link
              href="/riwayat"
              className="flex items-center gap-3 rounded-xl px-4 py-3 font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
            >
              <span>🕘</span> Riwayat Pengajuan
            </Link>

            <Link
              href="/profil"
              className="flex items-center gap-3 rounded-xl px-4 py-3 font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
            >
              <span>👤</span> Profil Saya
            </Link>
          </nav>

          <p className="mb-4 mt-10 px-3 text-[10px] font-extrabold uppercase tracking-[2px] text-slate-400">
            Lainnya
          </p>

          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-4 py-3 font-semibold text-red-500 transition hover:bg-red-50"
          >
            <span>↪</span> Keluar
          </Link>
        </div>

        <div className="border-t border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-extrabold text-blue-700">
              JD
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">John Doe</p>
              <p className="text-xs text-slate-400">Masyarakat</p>
            </div>
          </div>
        </div>
      </aside>

      {/* KONTEN UTAMA */}
      <div className="min-h-screen lg:ml-64">
        {/* HEADER */}
        <header className="flex h-[76px] items-center justify-between border-b border-slate-100 bg-white px-6 md:px-10">
          <div>
            <p className="text-xs font-medium text-slate-400">
              Portal Masyarakat / Dashboard
            </p>
            <h2 className="mt-1 font-extrabold text-slate-900">
              Dashboard
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-lg text-slate-600"
              aria-label="Notifikasi"
            >
              ♧
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-bold text-slate-800">John Doe</p>
                <p className="text-xs text-slate-400">Masyarakat</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-extrabold text-blue-700">
                JD
              </div>
            </div>
          </div>
        </header>

        {/* ISI DASHBOARD */}
        <div className="p-6 md:p-10">
          {/* SAPAAN */}
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-700 p-7 text-white md:p-9">
            <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-white/10" />

            <div className="relative max-w-2xl">
              <p className="text-sm font-medium text-blue-100">
                Selamat datang kembali,
              </p>
              <h1 className="mt-2 text-2xl font-extrabold md:text-3xl">
                Halo, John Doe! 👋
              </h1>
              <p className="mt-3 text-sm leading-7 text-blue-100">
                Kelola kebutuhan administrasi desa Anda melalui
                E-SURAT DESA. Ajukan surat baru dan pantau
                perkembangannya dengan mudah.
              </p>

              <Link
                href="/layanan"
                className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                + Buat Pengajuan Baru
              </Link>
            </div>
          </section>

          {/* STATISTIK */}
          <section className="mt-9">
            <div className="mb-5">
              <h2 className="text-lg font-extrabold text-slate-900">
                Ringkasan Pengajuan
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Informasi status seluruh permohonan surat Anda.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {statistik.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-500">
                      {item.label}
                    </p>
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl ${item.warna}`}>
                      {item.icon}
                    </span>
                  </div>

                  <h3 className="mt-5 text-3xl font-extrabold text-slate-900">
                    {item.jumlah}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {item.keterangan}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* RIWAYAT PENGAJUAN */}
          <section className="mt-10 rounded-2xl border border-slate-100 bg-white">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-extrabold text-slate-900">
                  Pengajuan Terbaru
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Daftar permohonan surat terakhir.
                </p>
              </div>

              <Link
                href="/riwayat"
                className="text-sm font-bold text-blue-600 hover:text-blue-700"
              >
                Lihat Semua →
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead className="bg-slate-50 text-xs text-slate-500">
                  <tr>
                    <th className="px-6 py-4 font-bold">Nomor Pengajuan</th>
                    <th className="px-6 py-4 font-bold">Jenis Layanan</th>
                    <th className="px-6 py-4 font-bold">Tanggal</th>
                    <th className="px-6 py-4 font-bold">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {pengajuan.map((item) => (
                    <tr key={item.nomor} className="text-sm">
                      <td className="px-6 py-5 font-bold text-slate-700">
                        {item.nomor}
                      </td>
                      <td className="px-6 py-5 text-slate-600">
                        {item.layanan}
                      </td>
                      <td className="px-6 py-5 text-slate-500">
                        {item.tanggal}
                      </td>
                      <td className="px-6 py-5">
                        <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${item.warna}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* INFORMASI */}
          <section className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <div className="flex items-center gap-3">
                <span className="text-2xl">💡</span>
                <h3 className="font-extrabold text-blue-900">
                  Informasi Pelayanan
                </h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-blue-800">
                Pastikan seluruh dokumen persyaratan telah disiapkan
                sebelum mengajukan permohonan surat.
              </p>
            </div>

            <div className="rounded-2xl border border-green-100 bg-green-50 p-6">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🔒</span>
                <h3 className="font-extrabold text-green-900">
                  Keamanan Data
                </h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-green-800">
                Gunakan akun pribadi dan jaga kerahasiaan informasi
                login Anda saat menggunakan layanan.
              </p>
            </div>
          </section>

          <footer className="mt-10 border-t border-slate-200 py-6 text-center text-xs text-slate-400">
            © 2026 E-SURAT DESA. Seluruh hak cipta dilindungi.
          </footer>
        </div>
      </div>
    </main>
  );
}
