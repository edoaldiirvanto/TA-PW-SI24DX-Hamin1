
import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  PutObjectCommand,
  HeadObjectCommand,
} from "@aws-sdk/client-s3";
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

    if (auth.response) return auth.response;

    const { id } = await params;

    const pengajuan = await prisma.pengajuan.findFirst({
      where: {
        id,
        userId: auth.user.id,
      },
      select: {
        id: true,
        _count: {
          select: { dokumen: true },
        },
      },
    });

    if (!pengajuan) {
      return NextResponse.json(
        { success: false, message: "Pengajuan tidak ditemukan." },
        { status: 404 },
      );
    }

    const body = await request.json();
    const { namaAsli, mimeType, ukuran } = body;

    if (
      typeof namaAsli !== "string" ||
      !namaAsli.trim() ||
      namaAsli.length > 255 ||
      typeof mimeType !== "string" ||
      typeof ukuran !== "number" ||
      !Number.isInteger(ukuran)
    ) {
      return NextResponse.json(
        { success: false, message: "Informasi dokumen tidak valid." },
        { status: 400 },
      );
    }

    const ekstensi = FORMAT_FILE[mimeType];

    if (!ekstensi) {
      return NextResponse.json(
        { success: false, message: "Format file harus PDF, JPG, atau PNG." },
        { status: 400 },
      );
    }

    if (ukuran <= 0 || ukuran > MAKSIMAL_UKURAN) {
      return NextResponse.json(
        { success: false, message: "Ukuran file maksimal 5 MB." },
        { status: 400 },
      );
    }

    if (pengajuan._count.dokumen >= MAKSIMAL_FILE) {
      return NextResponse.json(
        { success: false, message: "Maksimal 7 dokumen untuk satu pengajuan." },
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

export async function PUT(
  request: NextRequest,
  { params }: RouteContext,
) {
  try {
    const auth = await requireRole("MASYARAKAT");

    if (auth.response) return auth.response;

    const { id } = await params;

    const pengajuan = await prisma.pengajuan.findFirst({
      where: {
        id,
        userId: auth.user.id,
      },
      select: {
        id: true,
        _count: {
          select: { dokumen: true },
        },
      },
    });

    if (!pengajuan) {
      return NextResponse.json(
        { success: false, message: "Pengajuan tidak ditemukan." },
        { status: 404 },
      );
    }

    const body = await request.json();
    const { objectKey, namaFile, namaAsli, mimeType, ukuran } = body;

    if (
      typeof objectKey !== "string" ||
      typeof namaFile !== "string" ||
      typeof namaAsli !== "string" ||
      !namaAsli.trim() ||
      namaAsli.length > 255 ||
      typeof mimeType !== "string" ||
      typeof ukuran !== "number" ||
      !Number.isInteger(ukuran)
    ) {
      return NextResponse.json(
        { success: false, message: "Data konfirmasi dokumen tidak valid." },
        { status: 400 },
      );
    }

    const ekstensi = FORMAT_FILE[mimeType];

    if (
      !ekstensi ||
      ukuran <= 0 ||
      ukuran > MAKSIMAL_UKURAN
    ) {
      return NextResponse.json(
        { success: false, message: "Informasi dokumen tidak memenuhi ketentuan." },
        { status: 400 },
      );
    }

    const polaObjectKey = new RegExp(
      `^pengajuan/${id}/[0-9a-f-]{36}\\.${ekstensi}$`,
      "i",
    );

    if (
      !polaObjectKey.test(objectKey) ||
      namaFile !== objectKey.split("/").pop()
    ) {
      return NextResponse.json(
        { success: false, message: "Identitas objek dokumen tidak valid." },
        { status: 400 },
      );
    }

    if (pengajuan._count.dokumen >= MAKSIMAL_FILE) {
      return NextResponse.json(
        { success: false, message: "Maksimal 7 dokumen untuk satu pengajuan." },
        { status: 400 },
      );
    }

    const objek = await s3.send(
      new HeadObjectCommand({
        Bucket: STORAGE_BUCKET,
        Key: objectKey,
      }),
    );

    if (
      objek.ContentLength !== ukuran ||
      objek.ContentType !== mimeType
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "File di penyimpanan tidak sesuai dengan data upload.",
        },
        { status: 400 },
      );
    }

    const dokumen = await prisma.dokumen.create({
      data: {
        pengajuanId: id,
        namaFile,
        namaAsli: namaAsli.trim(),
        mimeType,
        ukuran,
        url: objectKey,
      },
      select: {
        id: true,
        namaFile: true,
        namaAsli: true,
        mimeType: true,
        ukuran: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Dokumen berhasil dikonfirmasi dan disimpan.",
        data: dokumen,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Confirm document upload API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengonfirmasi dokumen.",
      },
      { status: 500 },
    );
  }
}
