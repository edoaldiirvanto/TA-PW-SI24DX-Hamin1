import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const layanan = [
  {
    nomor: "01",
    nama: "Surat Pindah",
    deskripsi: "Layanan pengurusan surat keterangan pindah penduduk.",
    icon: "🏠",
  },
  {
    nomor: "02",
    nama: "Surat Domisili",
    deskripsi: "Surat keterangan tempat tinggal masyarakat.",
    icon: "📍",
  },
  {
    nomor: "03",
    nama: "Surat Keterangan Tidak Mampu",
    deskripsi: "Pengajuan surat keterangan kondisi ekonomi masyarakat.",
    icon: "🤝",
  },
  {
    nomor: "04",
    nama: "Surat Keterangan Usaha",
    deskripsi: "Surat keterangan untuk keperluan administrasi usaha.",
    icon: "🏪",
  },
  {
    nomor: "05",
    nama: "Surat Kelahiran",
    deskripsi: "Layanan administrasi keterangan kelahiran.",
    icon: "👶",
  },
  {
    nomor: "06",
    nama: "Surat Kematian",
    deskripsi: "Layanan administrasi keterangan kematian.",
    icon: "📄",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      {/* NAVBAR */}
        <Navbar />

      

{/* HERO */}
<section id="beranda" className="relative overflow-hidden bg-[#f5f8ff]">
  {/* BACKGROUND DECORATION */}
  <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-blue-200/30 blur-3xl" />
  <div className="pointer-events-none absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-indigo-200/30 blur-3xl" />

  <div className="container-main relative grid min-h-[460px] grid-cols-1 items-center gap-10 py-8 lg:grid-cols-2 lg:gap-10 lg:py-12 xl:gap-12">

    {/* KONTEN KIRI */}
    <div className="min-w-0 lg:self-start">
      <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold text-blue-700 shadow-sm">
        <span className="h-2 w-2 shrink-0 rounded-full bg-green-500" />
        PELAYANAN ADMINISTRASI DESA DIGITAL
      </div>

      <h2 className="max-w-2xl text-2xl font-extrabold leading-[1.2] tracking-tight text-slate-900 sm:text-3xl lg:text-4xl xl:text-[42px]">
        Urus Surat Desa Kini Lebih{" "}
        <span className="text-blue-600">Mudah dan Praktis.</span>
      </h2>

      <p className="mt-6 max-w-xl text-base leading-8 text-slate-500 sm:text-lg">
        Ajukan permohonan surat administrasi desa secara online,
        unggah dokumen persyaratan, dan pantau proses pengajuan
        tanpa harus bolak-balik ke kantor desa.
      </p>

      <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
        <Link
          href="/register"
          className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700 sm:px-7"
        >
          Mulai Pengajuan →
        </Link>

        <a
          href="#layanan"
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-bold text-slate-700 transition hover:border-blue-200 hover:text-blue-600 sm:px-7"
        >
          Lihat Layanan
        </a>
      </div>

      {/* STATISTIK */}
      <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-slate-200 pt-7 sm:mt-12 sm:gap-6">
        <div className="min-w-0">
          <p className="text-2xl font-extrabold text-slate-900 sm:text-3xl">6</p>
          <p className="mt-1 text-xs font-medium leading-5 text-slate-500 sm:text-sm">
            Jenis Layanan
          </p>
        </div>

        <div className="min-w-0">
          <p className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Online</p>
          <p className="mt-1 text-xs font-medium leading-5 text-slate-500 sm:text-sm">
            Pengajuan Digital
          </p>
        </div>

        <div className="min-w-0">
          <p className="text-2xl font-extrabold text-slate-900 sm:text-3xl">24/7</p>
          <p className="mt-1 text-xs font-medium leading-5 text-slate-500 sm:text-sm">
            Akses Pengajuan
          </p>
        </div>
      </div>
    </div>

    {/* ILUSTRASI */}
    <div className="relative mx-auto w-full min-w-0 max-w-[540px] lg:max-w-none">
      <div className="absolute inset-5 rounded-[40px] bg-blue-200/40 blur-2xl" />

      <div className="relative rounded-[24px] border border-white bg-white p-4 shadow-2xl shadow-blue-900/10 sm:rounded-[32px] sm:p-6 lg:p-7">
        <div className="flex min-w-0 items-center justify-between gap-3 border-b border-slate-100 pb-4 sm:pb-5">
          <div className="min-w-0">
            <p className="text-sm font-extrabold text-slate-900 sm:text-base">
              Portal Pelayanan Desa
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Sistem Administrasi Digital
            </p>
          </div>

          <span className="shrink-0 rounded-lg bg-green-50 px-2 py-1.5 text-[10px] font-bold text-green-700 sm:px-3 sm:text-xs">
            ● Sistem Online
          </span>
        </div>

        {/* KARTU UTAMA */}
        <div className="mt-5 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-4 text-white sm:mt-7 sm:p-6">
          <p className="text-sm font-medium text-blue-100">
            Selamat Datang
          </p>

          <h3 className="mt-2 text-xl font-extrabold sm:text-2xl">
            Pelayanan Lebih Dekat.
          </h3>

          <p className="mt-2 text-xs leading-6 text-blue-100 sm:text-sm">
            Semua kebutuhan administrasi desa dalam satu platform.
          </p>

          <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-white/15 p-3 sm:mt-6 sm:p-4">
            <div className="min-w-0">
              <p className="text-xs text-blue-100">
                Kemudahan Pelayanan
              </p>
              <p className="mt-1 text-sm font-bold sm:text-base">
                Cepat, Mudah, Transparan
              </p>
            </div>
            <span className="shrink-0 text-2xl sm:text-3xl">📋</span>
          </div>
        </div>

        {/* KARTU FITUR */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4">
          <div className="min-w-0 rounded-xl border border-slate-100 p-3 sm:p-4">
            <span className="text-2xl">📝</span>
            <p className="mt-2 text-xs font-bold text-slate-800 sm:mt-3 sm:text-sm">
              Pengajuan Surat
            </p>
            <p className="mt-1 text-[11px] leading-5 text-slate-400 sm:text-xs">
              Ajukan dari mana saja
            </p>
          </div>

          <div className="min-w-0 rounded-xl border border-slate-100 p-3 sm:p-4">
            <span className="text-2xl">🔍</span>
            <p className="mt-2 text-xs font-bold text-slate-800 sm:mt-3 sm:text-sm">
              Pantau Status
            </p>
            <p className="mt-1 text-[11px] leading-5 text-slate-400 sm:text-xs">
              Pantau proses pengajuan
            </p>
          </div>
        </div>

        {/* INFORMASI STATUS */}
        <div className="mt-4 flex items-center gap-3 rounded-xl bg-green-50 p-3 sm:mt-5 sm:p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-lg text-green-700 sm:h-10 sm:w-10">
            ✓
          </div>

          <div className="min-w-0">
            <p className="text-xs font-bold text-green-800 sm:text-sm">
              Proses Lebih Transparan
            </p>
            <p className="mt-1 text-[11px] leading-5 text-green-600 sm:text-xs">
              Informasi status dapat dipantau masyarakat.
            </p>
          </div>
        </div>
      </div>
    </div>

  </div>
</section>


      
{/* LAYANAN */}
<section id="layanan" className="container-main py-16 sm:py-20 lg:py-24">
  <div className="mx-auto max-w-2xl text-center">
    <span className="text-xs font-extrabold uppercase tracking-[2px] text-blue-600 sm:tracking-[3px]">
      Layanan Kami
    </span>

    <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
      Berbagai Kebutuhan Surat dalam Satu Platform
    </h2>

    <p className="mt-4 text-sm leading-7 text-slate-500 sm:mt-5 sm:text-base">
      Pilih layanan administrasi yang Anda butuhkan dan lakukan
      pengajuan secara online dengan mudah.
    </p>
  </div>

  <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
    {layanan.map((item) => (
      <div
        key={item.nomor}
        className="group flex min-w-0 flex-col rounded-2xl border border-slate-100 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5 sm:p-6 lg:p-7"
      >
        <div className="flex items-center justify-between">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-2xl transition group-hover:bg-blue-100 sm:h-14 sm:w-14 sm:rounded-2xl">
            {item.icon}
          </div>

          <span className="text-sm font-bold text-slate-300">
            {item.nomor}
          </span>
        </div>

        <h3 className="mt-5 text-base font-extrabold leading-snug text-slate-900 sm:mt-6 sm:text-lg">
          {item.nama}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-6 text-slate-500">
          {item.deskripsi}
        </p>

        <Link
          href="/login"
          className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-bold text-blue-600 transition group-hover:gap-3"
        >
          Ajukan Layanan <span>→</span>
        </Link>
      </div>
    ))}
  </div>
</section>

{/* ALUR */}
<section id="alur" className="bg-[#f5f8ff] py-16 sm:py-20 lg:py-24">
  <div className="container-main">
    <div className="mx-auto max-w-2xl text-center">
      <span className="text-xs font-extrabold uppercase tracking-[2px] text-blue-600 sm:tracking-[3px]">
        Alur Pelayanan
      </span>

      <h2 className="mt-4 text-2xl font-extrabold leading-tight text-slate-900 sm:text-3xl lg:text-4xl">
        Empat Langkah Pengajuan Surat
      </h2>

      <p className="mt-4 text-sm leading-7 text-slate-500 sm:mt-5 sm:text-base">
        Proses pengajuan dirancang sederhana agar mudah digunakan
        oleh seluruh lapisan masyarakat.
      </p>
    </div>

    <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 xl:gap-10">
      {[
        {
          nomor: "01",
          icon: "👤",
          judul: "Buat Akun",
          deskripsi: "Daftarkan akun untuk mengakses pelayanan.",
        },
        {
          nomor: "02",
          icon: "📋",
          judul: "Pilih Layanan",
          deskripsi: "Pilih jenis surat sesuai kebutuhan.",
        },
        {
          nomor: "03",
          icon: "📎",
          judul: "Lengkapi Data",
          deskripsi: "Isi formulir dan unggah dokumen persyaratan.",
        },
        {
          nomor: "04",
          icon: "🔍",
          judul: "Pantau Pengajuan",
          deskripsi: "Pantau perkembangan permohonan surat Anda.",
        },
      ].map((item) => (
        <div
          key={item.nomor}
          className="flex min-w-0 flex-col items-center text-center"
        >
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-white text-2xl shadow-sm sm:h-20 sm:w-20 sm:rounded-3xl sm:text-3xl">
            {item.icon}

            <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-[10px] font-extrabold text-white">
              {item.nomor}
            </span>
          </div>

          <h3 className="mt-5 text-base font-extrabold text-slate-900 sm:mt-6">
            {item.judul}
          </h3>

          <p className="mx-auto mt-2 max-w-[240px] text-sm leading-6 text-slate-500">
            {item.deskripsi}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

      
{/* TENTANG */}
<section id="tentang" className="container-main py-16 sm:py-20 lg:py-24">
  <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-700 to-indigo-800 px-5 py-12 text-center shadow-xl shadow-blue-900/10 sm:rounded-[32px] sm:px-10 sm:py-16 lg:px-16 lg:py-20">

    {/* DEKORASI BACKGROUND */}
    <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-indigo-300/20 blur-3xl" />

    <div className="relative mx-auto max-w-3xl">
      <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[2px] text-blue-100 sm:text-xs sm:tracking-[3px]">
        E-SURAT DESA
      </span>

      <h2 className="mt-5 text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
        Pelayanan Publik yang Lebih Mudah dan Transparan
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
        Mendukung digitalisasi administrasi desa melalui pelayanan
        surat yang lebih praktis, terstruktur, dan mudah dipantau.
      </p>

      <Link
        href="/register"
        className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-blue-700 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-50 sm:px-8 sm:py-4"
      >
        Mulai Sekarang <span>→</span>
      </Link>
    </div>
  </div>
</section>

{/* FOOTER */}
<Footer />
</main>
);
}

