
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth-guard";

type StatusPengajuan =
  | "MENUNGGU"
  | "DIPROSES"
  | "SELESAI"
  | "PERLU_REVISI";

export async function GET(request: Request) {
  try {
    const auth = await requireRole("ADMIN_DESA");

    if (auth.response) {
      return auth.response;
    }

    const { searchParams } = new URL(request.url);
    const parameterTahun = searchParams.get("tahun");
    const tahun = parameterTahun
      ? Number(parameterTahun)
      : new Date().getFullYear();

    if (
      !Number.isInteger(tahun) ||
      tahun < 2000 ||
      tahun > 9999
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Parameter tahun tidak valid.",
        },
        { status: 400 },
      );
    }

    const awalTahun = new Date(Date.UTC(tahun, 0, 1));
    const awalTahunBerikutnya = new Date(
      Date.UTC(tahun + 1, 0, 1),
    );

    const pengajuan = await prisma.pengajuan.findMany({
      where: {
        createdAt: {
          gte: awalTahun,
          lt: awalTahunBerikutnya,
        },
      },
      select: {
        status: true,
        createdAt: true,
        layanan: {
          select: {
            nama: true,
          },
        },
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    const daftarStatus: StatusPengajuan[] = [
      "MENUNGGU",
      "DIPROSES",
      "SELESAI",
      "PERLU_REVISI",
    ];

    const rekapStatus = Object.fromEntries(
      daftarStatus.map((status) => [status, 0]),
    ) as Record<StatusPengajuan, number>;

    const rekapBulanan = Array.from(
      { length: 12 },
      (_, index) => ({
        bulan: index + 1,
        total: 0,
      }),
    );

    const rekapLayanan: Record<string, number> = {};

    for (const item of pengajuan) {
      rekapStatus[item.status] += 1;

      const bulan = item.createdAt.getUTCMonth();
      rekapBulanan[bulan].total += 1;

      const namaLayanan = item.layanan.nama;
      rekapLayanan[namaLayanan] =
        (rekapLayanan[namaLayanan] || 0) + 1;
    }

    return NextResponse.json(
      {
        success: true,
        message: "Laporan pengajuan berhasil diambil.",
        data: {
          tahun,
          totalPengajuan: pengajuan.length,
          rekapStatus,
          rekapBulanan,
          rekapLayanan: Object.entries(rekapLayanan).map(
            ([namaLayanan, total]) => ({
              namaLayanan,
              total,
            }),
          ),
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Get admin laporan API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengambil laporan pengajuan.",
      },
      { status: 500 },
    );
  }
}
