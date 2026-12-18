
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth-guard";

export async function GET() {
  try {
    const auth = await requireRole("ADMIN_DESA");

    if (auth.response) {
      return auth.response;
    }

    const [
      totalPengajuan,
      menunggu,
      diproses,
      selesai,
      perluRevisi,
      totalMasyarakat,
      totalLayananAktif,
    ] = await Promise.all([
      prisma.pengajuan.count(),
      prisma.pengajuan.count({
        where: { status: "MENUNGGU" },
      }),
      prisma.pengajuan.count({
        where: { status: "DIPROSES" },
      }),
      prisma.pengajuan.count({
        where: { status: "SELESAI" },
      }),
      prisma.pengajuan.count({
        where: { status: "PERLU_REVISI" },
      }),
      prisma.user.count({
        where: { role: "MASYARAKAT" },
      }),
      prisma.layanan.count({
        where: { aktif: true },
      }),
    ]);

    return NextResponse.json(
      {
        success: true,
        message: "Statistik dashboard admin berhasil diambil.",
        data: {
          totalPengajuan,
          menunggu,
          diproses,
          selesai,
          perluRevisi,
          totalMasyarakat,
          totalLayananAktif,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Get admin statistik API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengambil statistik dashboard.",
      },
      { status: 500 },
    );
  }
}
