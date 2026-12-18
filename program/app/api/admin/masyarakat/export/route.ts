
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth-guard";

export async function GET(request: NextRequest) {
  try {
    const auth = await requireRole("ADMIN_DESA");

    if (auth.response) {
      return auth.response;
    }

    const { searchParams } = new URL(request.url);
    const cari = (searchParams.get("cari") || "").trim();

    if (cari.length > 100) {
      return NextResponse.json(
        {
          success: false,
          message: "Kata pencarian maksimal 100 karakter.",
        },
        { status: 400 },
      );
    }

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

    const masyarakat = await prisma.user.findMany({
      where,
      select: {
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
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const escapeCsv = (value: string | number | null | undefined) => {
      const text = String(value ?? "");
      return `"${text.replace(/"/g, '""')}"`;
    };

    const header = [
      "Nama",
      "NIK",
      "Email",
      "Telepon",
      "Alamat",
      "Tanggal Registrasi",
    ];

    const rows = masyarakat.map((item) => [
      item.profil?.nama,
      item.profil?.nik,
      item.email,
      item.profil?.telepon,
      item.profil?.alamat,
      item.createdAt.toISOString(),
    ]);

    const csv = [
      header.map(escapeCsv).join(","),
      ...rows.map((row) => row.map(escapeCsv).join(",")),
    ].join("\r\n");

    const csvWithBom = "\uFEFF" + csv;

    const tanggal = new Date().toISOString().slice(0, 10);

    return new NextResponse(csvWithBom, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="data-masyarakat-${tanggal}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Export masyarakat API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengekspor data masyarakat.",
      },
      { status: 500 },
    );
  }
}
