
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../app/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL belum dikonfigurasi.");
}

const adapter = new PrismaPg({
  connectionString,
});

const prisma = new PrismaClient({
  adapter,
});

const daftarLayanan = [
  {
    nama: "Surat Keterangan Pindah",
    deskripsi:
      "Layanan penerbitan surat keterangan pindah bagi warga sesuai ketentuan pemerintah desa.",
    estimasi: "1–2 Hari Kerja",
    persyaratan:
      "Persyaratan dokumen mengikuti ketentuan dan SOP pemerintah desa setempat. Silakan konfirmasi kepada Admin Desa sebelum mengajukan.",
  },
  {
    nama: "Surat Keterangan Domisili",
    deskripsi:
      "Layanan penerbitan surat keterangan domisili untuk menerangkan tempat tinggal pemohon.",
    estimasi: "1 Hari Kerja",
    persyaratan:
      "Persyaratan dokumen mengikuti ketentuan dan SOP pemerintah desa setempat. Silakan konfirmasi kepada Admin Desa sebelum mengajukan.",
  },
  {
    nama: "Surat Keterangan Tidak Mampu",
    deskripsi:
      "Layanan penerbitan surat keterangan tidak mampu berdasarkan verifikasi pemerintah desa.",
    estimasi: "1–2 Hari Kerja",
    persyaratan:
      "Persyaratan dokumen mengikuti ketentuan dan SOP pemerintah desa setempat. Silakan konfirmasi kepada Admin Desa sebelum mengajukan.",
  },
  {
    nama: "Surat Keterangan Usaha",
    deskripsi:
      "Layanan penerbitan surat keterangan usaha untuk menerangkan kegiatan usaha pemohon.",
    estimasi: "1–2 Hari Kerja",
    persyaratan:
      "Persyaratan dokumen mengikuti ketentuan dan SOP pemerintah desa setempat. Silakan konfirmasi kepada Admin Desa sebelum mengajukan.",
  },
  {
    nama: "Surat Keterangan Kelahiran",
    deskripsi:
      "Layanan penerbitan surat keterangan kelahiran berdasarkan informasi dan dokumen pendukung pemohon.",
    estimasi: "1–2 Hari Kerja",
    persyaratan:
      "Persyaratan dokumen mengikuti ketentuan dan SOP pemerintah desa setempat. Silakan konfirmasi kepada Admin Desa sebelum mengajukan.",
  },
  {
    nama: "Surat Keterangan Kematian",
    deskripsi:
      "Layanan penerbitan surat keterangan kematian berdasarkan informasi dan dokumen pendukung pemohon.",
    estimasi: "1–2 Hari Kerja",
    persyaratan:
      "Persyaratan dokumen mengikuti ketentuan dan SOP pemerintah desa setempat. Silakan konfirmasi kepada Admin Desa sebelum mengajukan.",
  },
];

async function main() {
  for (const layanan of daftarLayanan) {
    await prisma.layanan.upsert({
      where: {
        nama: layanan.nama,
      },
      update: {
        deskripsi: layanan.deskripsi,
        estimasi: layanan.estimasi,
        persyaratan: layanan.persyaratan,
        aktif: true,
      },
      create: layanan,
    });
  }

  console.log("Seed berhasil: 6 layanan surat tersedia.");
}

main()
  .catch((error) => {
    console.error("Seed layanan gagal:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
