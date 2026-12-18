
import { NextResponse } from "next/server";
import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth-guard";
import { s3, STORAGE_BUCKET } from "@/lib/storage";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function DELETE(
  request: Request,
  { params }: RouteContext,
) {
  try {
    const auth = await requireAuth();

    if (auth.response) {
      return auth.response;
    }

    if (
      auth.user.role !== "MASYARAKAT" &&
      auth.user.role !== "ADMIN_DESA"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Anda tidak memiliki hak akses.",
        },
        { status: 403 },
      );
    }

    const { id } = await params;

    const dokumen = await prisma.dokumen.findUnique({
      where: {
        id,
      },
      include: {
        pengajuan: {
          select: {
            userId: true,
          },
        },
      },
    });

    if (!dokumen) {
      return NextResponse.json(
        {
          success: false,
          message: "Dokumen tidak ditemukan.",
        },
        { status: 404 },
      );
    }

    if (
      auth.user.role === "MASYARAKAT" &&
      dokumen.pengajuan.userId !== auth.user.id
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Dokumen tidak ditemukan.",
        },
        { status: 404 },
      );
    }

    await s3.send(
      new DeleteObjectCommand({
        Bucket: STORAGE_BUCKET,
        Key: dokumen.url,
      }),
    );

    await prisma.dokumen.delete({
      where: {
        id: dokumen.id,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Dokumen berhasil dihapus.",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Delete document API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat menghapus dokumen.",
      },
      { status: 500 },
    );
  }
}
