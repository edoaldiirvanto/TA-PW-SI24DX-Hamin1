
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth-guard";

// GET: Mengambil profil masyarakat yang sedang login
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

// PUT: Memperbarui profil masyarakat yang sedang login
export async function PUT(request: Request) {
  try {
    const auth = await requireRole("MASYARAKAT");

    if (auth.response) {
      return auth.response;
    }

    const body = await request.json();

    const nama =
      typeof body.nama === "string" ? body.nama.trim() : "";

    const telepon =
      typeof body.telepon === "string" ? body.telepon.trim() : "";

    const alamat =
      typeof body.alamat === "string" ? body.alamat.trim() : "";

    if (!nama || !telepon || !alamat) {
      return NextResponse.json(
        {
          success: false,
          message: "Nama, nomor telepon, dan alamat wajib diisi.",
        },
        { status: 400 },
      );
    }

    const profil = await prisma.profilMasyarakat.update({
      where: {
        userId: auth.user.id,
      },
      data: {
        nama,
        telepon,
        alamat,
      },
      select: {
        nama: true,
        nik: true,
        telepon: true,
        alamat: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Profil berhasil diperbarui.",
        data: profil,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Update profile API error:", error);

    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "P2025"
    ) {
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
        success: false,
        message: "Terjadi kesalahan saat memperbarui profil.",
      },
      { status: 500 },
    );
  }
}
