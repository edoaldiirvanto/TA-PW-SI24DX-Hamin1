
import Link from "next/link";

const layanan = [
  {
    nomor: "01",
    nama: "Surat Keterangan Pindah",
    deskripsi: "Surat pengantar keterangan perpindahan penduduk dari desa ke wilayah tujuan.",
    icon: "🏠",
    estimasi: "1–2 Hari Kerja",
  },
  {
    nomor: "02",
    nama: "Surat Keterangan Domisili",
    deskripsi: "Surat keterangan resmi yang menerangkan tempat tinggal seseorang.",
    icon: "📍",
    estimasi: "1 Hari Kerja",
  },
  {
    nomor: "03",
    nama: "Surat Keterangan Tidak Mampu",
    deskripsi: "Surat keterangan kondisi ekonomi untuk keperluan administrasi tertentu.",
    icon: "📄",
    estimasi: "1–2 Hari Kerja",
  },
  {
    nomor: "04",
    nama: "Surat Keterangan Usaha",
    deskripsi: "Surat keterangan yang menerangkan bahwa warga memiliki kegiatan usaha.",
    icon: "🏪",
    estimasi: "1–2 Hari Kerja",
  },
  {
    nomor: "05",
    nama: "Surat Keterangan Kelahiran",
    deskripsi: "Surat keterangan mengenai peristiwa kelahiran untuk keperluan administrasi.",
    icon: "👶",
    estimasi: "1–2 Hari Kerja",
  },
  {
    nomor: "06",
    nama: "Surat Keterangan Kematian",
    deskripsi: "Surat keterangan mengenai peristiwa kematian penduduk.",
    icon: "🕊️",
    estimasi: "1–2 Hari Kerja",
  },
];

export default function LayananPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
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
      </div>

      <section className="container-main py-12 md:py-16">
        <div className="mb-10 max-w-2xl">
          <span className="text-sm font-bold uppercase tracking-wider text-blue-700">
            Layanan Administrasi
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
            Katalog Layanan Surat
          </h1>
          <p className="mt-4 leading-7 text-slate-600">
            Pilih jenis surat yang ingin Anda ajukan. Pastikan data dan
            persyaratan telah disiapkan sebelum mengirim permohonan.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {layanan.map((item) => (
            <div
              key={item.nomor}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-3xl">
                  {item.icon}
                </div>
                <span className="text-sm font-bold text-slate-300">
                  {item.nomor}
                </span>
              </div>

              <h2 className="mt-5 text-lg font-bold text-slate-900">
                {item.nama}
              </h2>

              <p className="mt-3 min-h-16 text-sm leading-6 text-slate-600">
                {item.deskripsi}
              </p>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-500">Estimasi proses</p>
                <p className="mt-1 text-sm font-semibold text-slate-700">
                  {item.estimasi}
                </p>
              </div>

              <Link
                href={`/pengajuan?layanan=${encodeURIComponent(item.nama)}`}
                className="mt-5 flex w-full items-center justify-center rounded-xl bg-blue-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
              >
                Ajukan Surat →
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-blue-100 bg-blue-50 p-6">
          <h3 className="font-bold text-blue-900">
            Informasi Persyaratan
          </h3>
          <p className="mt-2 text-sm leading-6 text-blue-800">
            Persyaratan administrasi dapat berbeda sesuai ketentuan desa.
            Informasi pada aplikasi ini masih berupa simulasi dan perlu
            disesuaikan dengan SOP desa yang menjadi lokasi penerapan.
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
