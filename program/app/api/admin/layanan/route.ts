
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth-guard";

// GET: Menampilkan seluruh layanan untuk admin
export async function GET() {
  try {
    const auth = await requireRole("ADMIN_DESA");

    if (auth.response) {
      return auth.response;
    }

    const layanan = await prisma.layanan.findMany({
      select: {
        id: true,
        nama: true,
        deskripsi: true,
        estimasi: true,
        persyaratan: true,
        aktif: true,
        createdAt: true,
        updatedAt: true,
        _count: {
          select: {
            pengajuan: true,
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
        message: "Daftar seluruh layanan admin berhasil diambil.",
        total: layanan.length,
        data: layanan.map((item) => ({
          id: item.id,
          nama: item.nama,
          deskripsi: item.deskripsi,
          estimasi: item.estimasi,
          persyaratan: item.persyaratan,
          aktif: item.aktif,
          totalPengajuan: item._count.pengajuan,
          createdAt: item.createdAt,
          updatedAt: item.updatedAt,
        })),
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Get admin layanan API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengambil daftar layanan.",
      },
      { status: 500 },
    );
  }
}

// POST: Menambahkan layanan baru
export async function POST(request: Request) {
  try {
    const auth = await requireRole("ADMIN_DESA");

    if (auth.response) {
      return auth.response;
    }

    const body = await request.json();

    const { nama, deskripsi, estimasi, persyaratan } = body;

    if (
      typeof nama !== "string" ||
      typeof deskripsi !== "string" ||
      typeof estimasi !== "string" ||
      typeof persyaratan !== "string"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Semua field layanan wajib berupa teks.",
        },
        { status: 400 },
      );
    }

    if (
      !nama.trim() ||
      !deskripsi.trim() ||
      !estimasi.trim() ||
      !persyaratan.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Semua field layanan wajib diisi.",
        },
        { status: 400 },
      );
    }

    if (
      nama.trim().length > 150 ||
      deskripsi.trim().length > 5000 ||
      estimasi.trim().length > 100 ||
      persyaratan.trim().length > 5000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Panjang salah satu field melebihi batas.",
        },
        { status: 400 },
      );
    }

    const namaBersih = nama.trim();

    const layananAda = await prisma.layanan.findUnique({
      where: {
        nama: namaBersih,
      },
      select: {
        id: true,
      },
    });

    if (layananAda) {
      return NextResponse.json(
        {
          success: false,
          message: "Nama layanan sudah terdaftar.",
        },
        { status: 409 },
      );
    }

    const layanan = await prisma.layanan.create({
      data: {
        nama: namaBersih,
        deskripsi: deskripsi.trim(),
        estimasi: estimasi.trim(),
        persyaratan: persyaratan.trim(),
        aktif: true,
      },
      select: {
        id: true,
        nama: true,
        deskripsi: true,
        estimasi: true,
        persyaratan: true,
        aktif: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Layanan baru berhasil ditambahkan.",
        data: layanan,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Create admin layanan API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat menambahkan layanan.",
      },
      { status: 500 },
    );
  }
}
