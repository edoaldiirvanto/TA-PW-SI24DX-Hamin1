
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth-guard";

// GET: Pencarian dan pagination data masyarakat
export async function GET(request: NextRequest) {
  try {
    const auth = await requireRole("ADMIN_DESA");

    if (auth.response) {
      return auth.response;
    }

    const { searchParams } = new URL(request.url);

    const cari = (searchParams.get("cari") || "").trim();
    const halamanParam = searchParams.get("halaman");
    const batasParam = searchParams.get("batas");

    const halaman = halamanParam === null ? 1 : Number(halamanParam);
    const batas = batasParam === null ? 10 : Number(batasParam);

    if (
      !Number.isInteger(halaman) ||
      halaman < 1 ||
      !Number.isInteger(batas) ||
      batas < 1 ||
      batas > 100
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Parameter halaman harus bilangan bulat positif dan batas antara 1 sampai 100.",
        },
        { status: 400 },
      );
    }

    if (cari.length > 100) {
      return NextResponse.json(
        {
          success: false,
          message: "Kata pencarian maksimal 100 karakter.",
        },
        { status: 400 },
      );
    }

    const skip = (halaman - 1) * batas;

    const where = {
      role: "MASYARAKAT" as const,
      ...(cari
        ? {
            OR: [
              {
                email: {
                  contains: cari,
                  mode: "insensitive" as const,
                },
              },
              {
                profil: {
                  is: {
                    nama: {
                      contains: cari,
                      mode: "insensitive" as const,
                    },
                  },
                },
              },
              {
                profil: {
                  is: {
                    nik: {
                      contains: cari,
                    },
                  },
                },
              },
            ],
          }
        : {}),
    };

   const [masyarakat, total, totalPengajuan] = await Promise.all([
  prisma.user.findMany({
    where,
    select: {
      id: true,
      email: true,
      createdAt: true,
      profil: {
        select: {
          nama: true,
          nik: true,
          telepon: true,
          alamat: true,
        },
      },
      _count: {
        select: {
          pengajuan: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
    skip,
    take: batas,
  }),

  prisma.user.count({
    where,
    
  }),
    prisma.pengajuan.count({
    where: {
      user: {
        role: "MASYARAKAT",
      },
    },
  }),
]);


    const totalHalaman = Math.ceil(total / batas);

    return NextResponse.json(
      {
        success: true,
        message: cari
          ? "Hasil pencarian masyarakat berhasil diambil."
          : "Data masyarakat berhasil diambil.",
        pagination: {
          halaman,
          batas,
          totalData: total,
          totalHalaman,
          halamanSebelumnya: halaman > 1,
          halamanBerikutnya: halaman < totalHalaman,
        },
        total: masyarakat.length,
        totalPengajuan,
        data: masyarakat.map((item) => ({
          id: item.id,
          email: item.email,
          createdAt: item.createdAt,
          profil: item.profil,
          totalPengajuan: item._count.pengajuan,
        })),
        
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Admin masyarakat API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengambil data masyarakat.",
      },
      { status: 500 },
    );
  }
}
