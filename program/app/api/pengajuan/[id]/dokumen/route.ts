
import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth-guard";
import { s3, STORAGE_BUCKET } from "@/lib/storage";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

const MAKSIMAL_FILE = 7;
const MAKSIMAL_UKURAN = 5 * 1024 * 1024;

const FORMAT_FILE: Record<string, string> = {
  "application/pdf": "pdf",
  "image/jpeg": "jpg",
  "image/png": "png",
};

export async function POST(
  request: NextRequest,
  { params }: RouteContext,
) {
  try {
    const auth = await requireRole("MASYARAKAT");

    if (auth.response) {
      return auth.response;
    }

    const { id } = await params;

    const pengajuan = await prisma.pengajuan.findFirst({
      where: {
        id,
        userId: auth.user.id,
      },
      select: {
        id: true,
        _count: {
          select: {
            dokumen: true,
          },
        },
      },
    });

    if (!pengajuan) {
      return NextResponse.json(
        {
          success: false,
          message: "Pengajuan tidak ditemukan.",
        },
        { status: 404 },
      );
    }

    const body = await request.json();
    const { namaAsli, mimeType, ukuran } = body;

    if (
      typeof namaAsli !== "string" ||
      !namaAsli.trim() ||
      typeof mimeType !== "string" ||
      typeof ukuran !== "number" ||
      !Number.isInteger(ukuran)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Informasi dokumen tidak valid.",
        },
        { status: 400 },
      );
    }

    const ekstensi = FORMAT_FILE[mimeType];

    if (!ekstensi) {
      return NextResponse.json(
        {
          success: false,
          message: "Format file harus PDF, JPG, atau PNG.",
        },
        { status: 400 },
      );
    }

    if (ukuran <= 0 || ukuran > MAKSIMAL_UKURAN) {
      return NextResponse.json(
        {
          success: false,
          message: "Ukuran file maksimal 5 MB.",
        },
        { status: 400 },
      );
    }

    if (pengajuan._count.dokumen >= MAKSIMAL_FILE) {
      return NextResponse.json(
        {
          success: false,
          message: "Maksimal 7 dokumen untuk satu pengajuan.",
        },
        { status: 400 },
      );
    }

    const namaFile = `${randomUUID()}.${ekstensi}`;
    const objectKey = `pengajuan/${id}/${namaFile}`;

    const command = new PutObjectCommand({
      Bucket: STORAGE_BUCKET,
      Key: objectKey,
      ContentType: mimeType,
      ContentLength: ukuran,
    });

    const uploadUrl = await getSignedUrl(s3, command, {
      expiresIn: 300,
    });

    return NextResponse.json(
      {
        success: true,
        message: "URL upload dokumen berhasil dibuat.",
        data: {
          uploadUrl,
          objectKey,
          namaFile,
          expiresIn: 300,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Create upload URL API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat menyiapkan upload dokumen.",
      },
      { status: 500 },
    );
  }
}
