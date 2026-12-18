
import { NextRequest, NextResponse } from "next/server";
import { StatusPengajuan } from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth-guard";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

const STATUS_VALID = [
  StatusPengajuan.MENUNGGU,
  StatusPengajuan.DIPROSES,
  StatusPengajuan.SELESAI,
  StatusPengajuan.PERLU_REVISI,
];

export async function PATCH(
  request: NextRequest,
  { params }: RouteContext,
) {
  try {
    const auth = await requireRole("ADMIN_DESA");

    if (auth.response) {
      return auth.response;
    }

    const { id } = await params;
    const body = await request.json();
    const { status, catatan } = body;

    if (
      typeof status !== "string" ||
      !STATUS_VALID.includes(status as StatusPengajuan)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Status pengajuan tidak valid.",
        },
        { status: 400 },
      );
    }

    if (
      catatan !== undefined &&
      catatan !== null &&
      typeof catatan !== "string"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Catatan harus berupa teks.",
        },
        { status: 400 },
      );
    }

    if (
      status === StatusPengajuan.PERLU_REVISI &&
      (typeof catatan !== "string" || !catatan.trim())
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Catatan wajib diisi jika pengajuan perlu direvisi.",
        },
        { status: 400 },
      );
    }

    const statusPengajuan = status as StatusPengajuan;

    const hasil = await prisma.$transaction(async (tx) => {
      const pengajuan = await tx.pengajuan.findUnique({
        where: { id },
        select: {
          id: true,
          nomor: true,
          status: true,
        },
      });

      if (!pengajuan) {
        return null;
      }

      const catatanBersih =
        typeof catatan === "string" ? catatan.trim() || null : null;

      const dataPengajuan = await tx.pengajuan.update({
        where: { id },
        data: {
          status: statusPengajuan,
          catatan: catatanBersih,
        },
        select: {
          id: true,
          nomor: true,
          status: true,
          catatan: true,
          updatedAt: true,
        },
      });

      await tx.riwayatStatus.create({
        data: {
          pengajuanId: id,
          adminId: auth.user.id,
          status: statusPengajuan,
          catatan: catatanBersih,
        },
      });

      return dataPengajuan;
    });

    if (!hasil) {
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
        message: "Status pengajuan berhasil diperbarui.",
        data: hasil,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Update status pengajuan API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat memperbarui status pengajuan.",
      },
      { status: 500 },
    );
  }
}
