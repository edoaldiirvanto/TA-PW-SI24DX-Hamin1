
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth-guard";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  _request: Request,
  { params }: RouteContext,
) {
  try {
    const auth = await requireRole("MASYARAKAT");

    if (auth.response) {
      return auth.response;
    }

    const { id } = await params;

    const pengajuan = await prisma.pengajuan.findFirst({
      where: {
        id,
        userId: auth.user.id,
      },
      select: {
        id: true,
        nomor: true,
        keperluan: true,
        status: true,
        catatan: true,
        createdAt: true,
        updatedAt: true,
        layanan: {
          select: {
            nama: true,
            deskripsi: true,
            estimasi: true,
            persyaratan: true,
          },
        },
        dokumen: {
          select: {
            id: true,
            namaFile: true,
            namaAsli: true,
            mimeType: true,
            ukuran: true,
            createdAt: true,
          },
        },
        riwayat: {
          select: {
            status: true,
            catatan: true,
            createdAt: true,
          },
          orderBy: {
            createdAt: "asc",
          },
        },
      },
    });

    if (!pengajuan) {
      return NextResponse.json(
        {
          success: false,
          message: "Pengajuan tidak ditemukan.",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Detail pengajuan berhasil diambil.",
        data: pengajuan,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Get detail pengajuan API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengambil detail pengajuan.",
      },
      { status: 500 },
    );
  }
}
