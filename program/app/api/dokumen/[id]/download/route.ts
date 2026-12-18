
import { NextResponse } from "next/server";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { prisma } from "@/lib/prisma";
import { requireAuth } from "@/lib/auth-guard";
import { s3, STORAGE_BUCKET } from "@/lib/storage";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  request: Request,
  { params }: RouteContext,
) {
  try {
    const auth = await requireAuth();

    if (auth.response) {
      return auth.response;
    }

    const { id } = await params;

    const dokumen = await prisma.dokumen.findUnique({
      where: { id },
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

    if (auth.user.role !== "MASYARAKAT" &&
        auth.user.role !== "ADMIN_DESA") {
      return NextResponse.json(
        {
          success: false,
          message: "Anda tidak memiliki hak akses.",
        },
        { status: 403 },
      );
    }

    const command = new GetObjectCommand({
      Bucket: STORAGE_BUCKET,
      Key: dokumen.url,
      ResponseContentType: dokumen.mimeType,
      ResponseContentDisposition:
        `attachment; filename*=UTF-8''${encodeURIComponent(dokumen.namaAsli)}`,
    });

    const downloadUrl = await getSignedUrl(s3, command, {
      expiresIn: 300,
    });

    return NextResponse.json(
      {
        success: true,
        message: "URL download dokumen berhasil dibuat.",
        data: {
          downloadUrl,
          namaFile: dokumen.namaAsli,
          mimeType: dokumen.mimeType,
          ukuran: dokumen.ukuran,
          expiresIn: 300,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Download document API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat menyiapkan download dokumen.",
      },
      { status: 500 },
    );
  }
}
