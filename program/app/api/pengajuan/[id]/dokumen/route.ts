
import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  PutObjectCommand,
  HeadObjectCommand,
  GetObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { prisma } from "@/lib/prisma";
import { requireAuth, requireRole } from "@/lib/auth-guard";
import { s3, STORAGE_BUCKET } from "@/lib/storage";

type RouteContext = {
  params: Promise<{ id: string }>;
};

const MAKSIMAL_FILE = 7;
const MAKSIMAL_UKURAN = 5 * 1024 * 1024;

const FORMAT_FILE: Record<string, string> = {
  "application/pdf": "pdf",
  "image/jpeg": "jpg",
  "image/png": "png",
};

function validasiMagicBytes(
  mimeType: string,
  bytes: Uint8Array,
): boolean {
  if (mimeType === "application/pdf") {
    return (
      bytes.length >= 5 &&
      bytes[0] === 0x25 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x44 &&
      bytes[3] === 0x46 &&
      bytes[4] === 0x2d
    );
  }

  if (mimeType === "image/jpeg") {
    return (
      bytes.length >= 3 &&
      bytes[0] === 0xff &&
      bytes[1] === 0xd8 &&
      bytes[2] === 0xff
    );
  }

  if (mimeType === "image/png") {
    const tandaPNG = [
      0x89, 0x50, 0x4e, 0x47,
      0x0d, 0x0a, 0x1a, 0x0a,
    ];

    return (
      bytes.length >= 8 &&
      tandaPNG.every((nilai, index) => bytes[index] === nilai)
    );
  }

  return false;
}

// GET: Daftar dokumen dalam satu pengajuan
export async function GET(
  request: Request,
  { params }: RouteContext,
) {
  try {
    const auth = await requireAuth();
    if (auth.response) return auth.response;

    const { id } = await params;

    if (
      auth.user.role !== "MASYARAKAT" &&
      auth.user.role !== "ADMIN_DESA"
    ) {
      return NextResponse.json(
        { success: false, message: "Anda tidak memiliki hak akses." },
        { status: 403 },
      );
    }

    const pengajuan = await prisma.pengajuan.findUnique({
      where: { id },
      select: { id: true, userId: true },
    });

    if (
      !pengajuan ||
      (auth.user.role === "MASYARAKAT" &&
        pengajuan.userId !== auth.user.id)
    ) {
      return NextResponse.json(
        { success: false, message: "Pengajuan tidak ditemukan." },
        { status: 404 },
      );
    }

    const dokumen = await prisma.dokumen.findMany({
      where: { pengajuanId: id },
      select: {
        id: true,
        namaFile: true,
        namaAsli: true,
        mimeType: true,
        ukuran: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Daftar dokumen berhasil diambil.",
        data: { total: dokumen.length, dokumen },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Get document list API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengambil daftar dokumen.",
      },
      { status: 500 },
    );
  }
}

// POST: Membuat URL upload dokumen
export async function POST(
  request: NextRequest,
  { params }: RouteContext,
) {
  try {
    const auth = await requireRole("MASYARAKAT");
    if (auth.response) return auth.response;

    const { id } = await params;

    const pengajuan = await prisma.pengajuan.findFirst({
      where: { id, userId: auth.user.id },
      select: {
        id: true,
        _count: { select: { dokumen: true } },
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

// PUT: Konfirmasi upload dan simpan metadata dokumen
export async function PUT(
  request: NextRequest,
  { params }: RouteContext,
) {
  try {
    const auth = await requireRole("MASYARAKAT");
    if (auth.response) return auth.response;

    const { id } = await params;

    const pengajuan = await prisma.pengajuan.findFirst({
      where: { id, userId: auth.user.id },
      select: {
        id: true,
        _count: { select: { dokumen: true } },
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

    if (!ekstensi || ukuran <= 0 || ukuran > MAKSIMAL_UKURAN) {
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

    console.log("=== PEMERIKSAAN DOKUMEN ===");
    console.log("Ukuran request:", ukuran);
    console.log("Ukuran storage:", objek.ContentLength);
    console.log("MIME request:", mimeType);
    console.log("MIME storage:", objek.ContentType);

    if (objek.ContentLength !== ukuran) {
      return NextResponse.json(
        {
          success: false,
          message: "Ukuran file di storage tidak sesuai.",
        },
        { status: 400 },
      );
    }

    // Baca maksimal 8 byte awal untuk memeriksa format asli file.
    const hasilFile = await s3.send(
      new GetObjectCommand({
        Bucket: STORAGE_BUCKET,
        Key: objectKey,
        Range: "bytes=0-7",
      }),
    );

    if (!hasilFile.Body) {
      return NextResponse.json(
        {
          success: false,
          message: "Isi file tidak dapat diperiksa.",
        },
        { status: 400 },
      );
    }

    const bytes = await hasilFile.Body.transformToByteArray();

    if (!validasiMagicBytes(mimeType, bytes)) {
      return NextResponse.json(
        {
          success: false,
          message: "Isi file tidak sesuai dengan format yang dikirim.",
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
