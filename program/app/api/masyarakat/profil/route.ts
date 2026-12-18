
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth-guard";

export async function GET() {
  try {
    const auth = await requireRole("MASYARAKAT");

    if (auth.response) {
      return auth.response;
    }

    const profil = await prisma.profilMasyarakat.findUnique({
      where: {
        userId: auth.user.id,
      },
      select: {
        id: true,
        nik: true,
        nama: true,
        telepon: true,
        alamat: true,
        createdAt: true,
        updatedAt: true,
        user: {
          select: {
            email: true,
          },
        },
      },
    });

    if (!profil) {
      return NextResponse.json(
        {
          success: false,
          message: "Profil masyarakat tidak ditemukan.",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Profil masyarakat berhasil diambil.",
        data: {
          id: profil.id,
          nama: profil.nama,
          nik: profil.nik,
          email: profil.user.email,
          telepon: profil.telepon,
          alamat: profil.alamat,
          createdAt: profil.createdAt,
          updatedAt: profil.updatedAt,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Get profile API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengambil profil.",
      },
      { status: 500 },
    );
  }
}
