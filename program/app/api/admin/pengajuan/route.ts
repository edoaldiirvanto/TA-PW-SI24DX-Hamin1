
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth-guard";

export async function GET() {
  try {
    const auth = await requireRole("ADMIN_DESA");

    if (auth.response) {
      return auth.response;
    }

    const pengajuan = await prisma.pengajuan.findMany({
      select: {
        id: true,
        nomor: true,
        keperluan: true,
        status: true,
        catatan: true,
        createdAt: true,
        updatedAt: true,
        user: {
          select: {
            email: true,
            profil: {
              select: {
                nama: true,
                nik: true,
                telepon: true,
                alamat: true,
              },
            },
          },
        },
        layanan: {
          select: {
            nama: true,
            estimasi: true,
          },
        },
        _count: {
          select: {
            dokumen: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Daftar seluruh pengajuan berhasil diambil.",
        total: pengajuan.length,
        data: pengajuan,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Get admin pengajuan API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengambil daftar pengajuan.",
      },
      { status: 500 },
    );
  }
}
