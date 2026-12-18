
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth-guard";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

// GET: Mengambil detail satu masyarakat
export async function GET(
  _request: Request,
  context: RouteContext,
) {
  try {
    const auth = await requireRole("ADMIN_DESA");

    if (auth.response) {
      return auth.response;
    }

    const { id } = await context.params;

    if (!id || !id.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "ID masyarakat tidak valid.",
        },
        { status: 400 },
      );
    }

    const masyarakat = await prisma.user.findFirst({
      where: {
        id,
        role: "MASYARAKAT",
      },
      select: {
        id: true,
        email: true,
        createdAt: true,
        updatedAt: true,
        profil: {
          select: {
            id: true,
            nama: true,
            nik: true,
            telepon: true,
            alamat: true,
            createdAt: true,
            updatedAt: true,
          },
        },
        _count: {
          select: {
            pengajuan: true,
          },
        },
      },
    });

    if (!masyarakat) {
      return NextResponse.json(
        {
          success: false,
          message: "Data masyarakat tidak ditemukan.",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Detail masyarakat berhasil diambil.",
        data: {
          id: masyarakat.id,
          email: masyarakat.email,
          createdAt: masyarakat.createdAt,
          updatedAt: masyarakat.updatedAt,
          profil: masyarakat.profil,
          totalPengajuan: masyarakat._count.pengajuan,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Get admin detail masyarakat API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengambil detail masyarakat.",
      },
      { status: 500 },
    );
  }
}

// PATCH: Memperbarui profil masyarakat
export async function PATCH(
  request: Request,
  context: RouteContext,
) {
  try {
    const auth = await requireRole("ADMIN_DESA");

    if (auth.response) {
      return auth.response;
    }

    const { id } = await context.params;

    if (!id || !id.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "ID masyarakat tidak valid.",
        },
        { status: 400 },
      );
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Format JSON tidak valid.",
        },
        { status: 400 },
      );
    }

    if (
      typeof body !== "object" ||
      body === null ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Data permintaan tidak valid.",
        },
        { status: 400 },
      );
    }

    const data = body as Record<string, unknown>;

    const allowedFields = [
      "nama",
      "telepon",
      "alamat",
    ];

    const fields = Object.keys(data);

    if (
      fields.length === 0 ||
      fields.some((field) => !allowedFields.includes(field))
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Field kosong atau terdapat field yang tidak diizinkan.",
        },
        { status: 400 },
      );
    }

    const masyarakat = await prisma.user.findFirst({
      where: {
        id,
        role: "MASYARAKAT",
      },
      select: {
        id: true,
        profil: {
          select: {
            id: true,
          },
        },
      },
    });

    if (!masyarakat || !masyarakat.profil) {
      return NextResponse.json(
        {
          success: false,
          message: "Data masyarakat tidak ditemukan.",
        },
        { status: 404 },
      );
    }

    const updateData: {
      nama?: string;
      telepon?: string;
      alamat?: string;
    } = {};

    const batasField = {
      nama: 150,
      telepon: 20,
      alamat: 500,
    } as const;

    for (const field of [
      "nama",
      "telepon",
      "alamat",
    ] as const) {
      if (data[field] !== undefined) {
        if (typeof data[field] !== "string") {
          return NextResponse.json(
            {
              success: false,
              message: `Field ${field} harus berupa teks.`,
            },
            { status: 400 },
          );
        }

        const value = (data[field] as string).trim();

        if (!value) {
          return NextResponse.json(
            {
              success: false,
              message: `Field ${field} tidak boleh kosong.`,
            },
            { status: 400 },
          );
        }

        if (value.length > batasField[field]) {
          return NextResponse.json(
            {
              success: false,
              message: `Field ${field} melebihi batas karakter.`,
            },
            { status: 400 },
          );
        }

        updateData[field] = value;
      }
    }

    if (updateData.telepon) {
      if (!/^[0-9+\-\s()]{8,20}$/.test(updateData.telepon)) {
        return NextResponse.json(
          {
            success: false,
            message: "Format nomor telepon tidak valid.",
          },
          { status: 400 },
        );
      }
    }

    const profil = await prisma.profilMasyarakat.update({
      where: {
        id: masyarakat.profil.id,
      },
      data: updateData,
      select: {
        id: true,
        nama: true,
        nik: true,
        telepon: true,
        alamat: true,
        updatedAt: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Profil masyarakat berhasil diperbarui.",
        data: {
          userId: masyarakat.id,
          profil,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Update admin masyarakat API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat memperbarui profil masyarakat.",
      },
      { status: 500 },
    );
  }
}
