
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="container-main flex min-h-[76px] flex-wrap items-center justify-between gap-x-6 gap-y-3 py-3 lg:flex-nowrap">
        
        {/* LOGO */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-xl text-white">
            🏛️
          </div>

          <div className="min-w-0">
            <h1 className="whitespace-nowrap text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
              E-SURAT DESA
            </h1>
            <p className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-[1.5px] text-slate-400 sm:text-[10px]">
              Pelayanan Digital
            </p>
          </div>
        </Link>

        {/* NAVIGASI */}
        <nav className="hidden items-center justify-center gap-5 xl:gap-8 lg:flex">
          <Link
            href="/"
            className="whitespace-nowrap text-sm font-semibold text-blue-600 transition hover:text-blue-700"
          >
            Beranda
          </Link>

          <Link
            href="/#layanan"
            className="whitespace-nowrap text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Layanan
          </Link>

          <Link
            href="/#alur"
            className="whitespace-nowrap text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Alur Pelayanan
          </Link>

          <Link
            href="/#tentang"
            className="whitespace-nowrap text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            Tentang
          </Link>
        </nav>

        {/* TOMBOL AKSI */}
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/login"
            className="rounded-xl px-3 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100 sm:px-4"
          >
            Masuk
          </Link>

          <Link
            href="/register"
            className="whitespace-nowrap rounded-xl bg-blue-600 px-3 py-2.5 text-xs font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 sm:px-5 sm:text-sm"
          >
            Daftar Sekarang
          </Link>
        </div>
      </div>
    </header>
  );
}
