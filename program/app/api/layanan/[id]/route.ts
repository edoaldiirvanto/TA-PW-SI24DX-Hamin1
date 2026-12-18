
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  _request: NextRequest,
  { params }: RouteContext,
) {
  try {
    const { id } = await params;

    const layanan = await prisma.layanan.findFirst({
      where: {
        id,
        aktif: true,
      },
      select: {
        id: true,
        nama: true,
        deskripsi: true,
        estimasi: true,
        persyaratan: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!layanan) {
      return NextResponse.json(
        {
          success: false,
          message: "Layanan tidak ditemukan atau tidak aktif.",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Detail layanan berhasil diambil.",
        data: layanan,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Get detail layanan API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengambil detail layanan.",
      },
      { status: 500 },
    );
  }
}
