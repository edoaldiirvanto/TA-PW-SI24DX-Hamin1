
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth-guard";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

// PATCH: Mengubah data dan status layanan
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
          message: "ID layanan tidak valid.",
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
      "deskripsi",
      "estimasi",
      "persyaratan",
      "aktif",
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

    const layananAda = await prisma.layanan.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!layananAda) {
      return NextResponse.json(
        {
          success: false,
          message: "Layanan tidak ditemukan.",
        },
        { status: 404 },
      );
    }

    const updateData: {
      nama?: string;
      deskripsi?: string;
      estimasi?: string;
      persyaratan?: string;
      aktif?: boolean;
    } = {};

    const batasField = {
      nama: 150,
      deskripsi: 5000,
      estimasi: 100,
      persyaratan: 5000,
    } as const;

    for (const field of [
      "nama",
      "deskripsi",
      "estimasi",
      "persyaratan",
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

    if (data.aktif !== undefined) {
      if (typeof data.aktif !== "boolean") {
        return NextResponse.json(
          {
            success: false,
            message: "Field aktif harus berupa boolean.",
          },
          { status: 400 },
        );
      }

      updateData.aktif = data.aktif;
    }

    if (updateData.nama) {
      const namaDipakai = await prisma.layanan.findFirst({
        where: {
          nama: updateData.nama,
          NOT: { id },
        },
        select: { id: true },
      });

      if (namaDipakai) {
        return NextResponse.json(
          {
            success: false,
            message: "Nama layanan sudah digunakan layanan lain.",
          },
          { status: 409 },
        );
      }
    }

    const layanan = await prisma.layanan.update({
      where: { id },
      data: updateData,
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
    });

    return NextResponse.json(
      {
        success: true,
        message: "Data layanan berhasil diperbarui.",
        data: {
          id: layanan.id,
          nama: layanan.nama,
          deskripsi: layanan.deskripsi,
          estimasi: layanan.estimasi,
          persyaratan: layanan.persyaratan,
          aktif: layanan.aktif,
          totalPengajuan: layanan._count.pengajuan,
          createdAt: layanan.createdAt,
          updatedAt: layanan.updatedAt,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Update admin layanan API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat memperbarui layanan.",
      },
      { status: 500 },
    );
  }
}

// DELETE: Menghapus atau menonaktifkan layanan
export async function DELETE(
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
          message: "ID layanan tidak valid.",
        },
        { status: 400 },
      );
    }

    const layanan = await prisma.layanan.findUnique({
      where: { id },
      select: {
        id: true,
        nama: true,
        _count: {
          select: {
            pengajuan: true,
          },
        },
      },
    });

    if (!layanan) {
      return NextResponse.json(
        {
          success: false,
          message: "Layanan tidak ditemukan.",
        },
        { status: 404 },
      );
    }

    // Layanan yang memiliki pengajuan hanya dinonaktifkan.
    if (layanan._count.pengajuan > 0) {
      const hasil = await prisma.layanan.update({
        where: { id },
        data: { aktif: false },
        select: {
          id: true,
          nama: true,
          aktif: true,
        },
      });

      return NextResponse.json(
        {
          success: true,
          message:
            "Layanan memiliki riwayat pengajuan sehingga hanya dinonaktifkan.",
          data: {
            ...hasil,
            totalPengajuan: layanan._count.pengajuan,
            dihapusPermanen: false,
          },
        },
        { status: 200 },
      );
    }

    // Hapus permanen jika belum memiliki pengajuan.
    const penghapusan = await prisma.layanan.deleteMany({
      where: {
        id,
        pengajuan: {
          none: {},
        },
      },
    });

    if (penghapusan.count === 1) {
      return NextResponse.json(
        {
          success: true,
          message: "Layanan berhasil dihapus secara permanen.",
          data: {
            id: layanan.id,
            nama: layanan.nama,
            dihapusPermanen: true,
          },
        },
        { status: 200 },
      );
    }

    // Jika ada pengajuan baru saat proses berlangsung,
    // layanan diamankan dengan menonaktifkannya.
    const penonaktifan = await prisma.layanan.updateMany({
      where: { id },
      data: { aktif: false },
    });

    if (penonaktifan.count === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Layanan tidak ditemukan.",
        },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Layanan memiliki pengajuan sehingga hanya dinonaktifkan.",
        data: {
          id: layanan.id,
          nama: layanan.nama,
          aktif: false,
          dihapusPermanen: false,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Delete admin layanan API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat menghapus layanan.",
      },
      { status: 500 },
    );
  }
}
