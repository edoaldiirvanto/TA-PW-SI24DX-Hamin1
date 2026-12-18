
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth-guard";

export async function GET(request: NextRequest) {
  try {
    const auth = await requireRole("ADMIN_DESA");

    if (auth.response) {
      return auth.response;
    }

    const searchParams = request.nextUrl.searchParams;
    const halaman = Number(searchParams.get("halaman") || 1);
    const batas = Number(searchParams.get("batas") || 10);

    if (
      !Number.isInteger(halaman) ||
      !Number.isInteger(batas) ||
      halaman < 1 ||
      batas < 1 ||
      batas > 100
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Parameter halaman atau batas tidak valid.",
        },
        { status: 400 },
      );
    }

    const [total, aktivitas] = await Promise.all([
      prisma.riwayatStatus.count(),

      prisma.riwayatStatus.findMany({
        skip: (halaman - 1) * batas,
        take: batas,
        orderBy: {
          createdAt: "desc",
        },
        select: {
          id: true,
          status: true,
          catatan: true,
          createdAt: true,
          admin: {
            select: {
              email: true,
              profil: {
                select: {
                  nama: true,
                },
              },
            },
          },
          pengajuan: {
            select: {
              id: true,
              nomor: true,
              status: true,
              user: {
                select: {
                  profil: {
                    select: {
                      nama: true,
                    },
                  },
                },
              },
              layanan: {
                select: {
                  nama: true,
                },
              },
            },
          },
        },
      }),
    ]);

    return NextResponse.json(
      {
        success: true,
        message: "Aktivitas admin berhasil diambil.",
        pagination: {
          halaman,
          batas,
          total,
          totalHalaman: Math.ceil(total / batas),
        },
        data: aktivitas.map((item) => ({
          id: item.id,
          status: item.status,
          catatan: item.catatan,
          waktu: item.createdAt,
          admin: item.admin
            ? {
                nama:
                  item.admin.profil?.nama || item.admin.email,
                email: item.admin.email,
              }
            : null,
          pengajuan: {
            id: item.pengajuan.id,
            nomor: item.pengajuan.nomor,
            statusSaatIni: item.pengajuan.status,
            namaPemohon:
              item.pengajuan.user.profil?.nama || null,
            layanan: item.pengajuan.layanan.nama,
          },
        })),
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Get admin aktivitas API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengambil aktivitas admin.",
      },
      { status: 500 },
    );
  }
}
