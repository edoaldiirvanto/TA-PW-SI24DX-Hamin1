
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const layanan = await prisma.layanan.findMany({
      where: {
        aktif: true,
      },
      select: {
        id: true,
        nama: true,
        deskripsi: true,
        estimasi: true,
        persyaratan: true,
      },
      orderBy: {
        nama: "asc",
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Daftar layanan berhasil diambil.",
        total: layanan.length,
        data: layanan,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Get layanan API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengambil daftar layanan.",
      },
      { status: 500 },
    );
  }
}
