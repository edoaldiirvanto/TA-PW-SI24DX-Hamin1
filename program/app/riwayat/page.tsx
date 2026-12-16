
import Link from "next/link";

const riwayat = [
  {
    nomor: "SR-2026-001",
    layanan: "Surat Keterangan Domisili",
    tanggal: "10 Desember 2026",
    status: "Selesai",
    warna: "bg-green-100 text-green-700",
    keterangan: "Surat telah selesai diproses oleh admin desa.",
  },
  {
    nomor: "SR-2026-002",
    layanan: "Surat Keterangan Usaha",
    tanggal: "12 Desember 2026",
    status: "Diproses",
    warna: "bg-blue-100 text-blue-700",
    keterangan: "Permohonan sedang diperiksa oleh admin desa.",
  },
  {
    nomor: "SR-2026-003",
    layanan: "Surat Keterangan Pindah",
    tanggal: "15 Desember 2026",
    status: "Perlu Revisi",
    warna: "bg-orange-100 text-orange-700",
    keterangan: "Mohon periksa kembali dokumen persyaratan yang diunggah.",
  },
];

export default function RiwayatPage() {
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

      <section className="container-main py-12">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-blue-700">
              Aktivitas Masyarakat
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-slate-900">
              Riwayat Pengajuan
            </h1>
            <p className="mt-3 text-slate-600">
              Pantau perkembangan seluruh permohonan surat Anda.
            </p>
          </div>

          <Link href="/layanan" className="btn-primary text-center">
            + Buat Pengajuan
          </Link>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Total Pengajuan</p>
            <p className="mt-2 text-3xl font-extrabold text-slate-900">03</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Sedang Diproses</p>
            <p className="mt-2 text-3xl font-extrabold text-blue-700">01</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Selesai</p>
            <p className="mt-2 text-3xl font-extrabold text-green-700">01</p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-6">
            <h2 className="text-lg font-bold text-slate-900">
              Daftar Permohonan
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Contoh data pengajuan untuk demonstrasi aplikasi.
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {riwayat.map((item) => (
              <div
                key={item.nomor}
                className="flex flex-col gap-4 p-6 transition hover:bg-slate-50 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl">
                    📄
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">
                      {item.layanan}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Nomor: {item.nomor}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Tanggal pengajuan: {item.tanggal}
                    </p>
                    <p className="mt-2 text-sm text-slate-600">
                      {item.keterangan}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center md:justify-end">
                  <span
                    className={`rounded-full px-4 py-2 text-xs font-bold ${item.warna}`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5">
          <p className="text-sm leading-6 text-blue-800">
            <strong>Informasi:</strong> Data di atas merupakan data simulasi.
            Pada tahap backend, riwayat akan ditampilkan berdasarkan pengajuan
            yang benar-benar dikirim oleh akun masyarakat.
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
