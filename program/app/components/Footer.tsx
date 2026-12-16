
export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="container-main flex flex-col items-center justify-between gap-5 py-8 text-center md:flex-row md:text-left">
        <div>
          <h3 className="font-extrabold text-slate-900">
            E-SURAT DESA
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Sistem Pelayanan Administrasi Desa Digital
          </p>
        </div>

        <p className="text-xs text-slate-400">
          © 2026 E-SURAT DESA. Seluruh hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
