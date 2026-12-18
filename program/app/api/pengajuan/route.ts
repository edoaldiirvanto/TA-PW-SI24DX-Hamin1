
import { randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth-guard";


export async function GET() {
  try {
    const auth = await requireRole("MASYARAKAT");

    if (auth.response) {
      return auth.response;
    }

    const pengajuan = await prisma.pengajuan.findMany({
      where: {
        userId: auth.user.id,
      },
      select: {
        id: true,
        nomor: true,
        keperluan: true,
        status: true,
        catatan: true,
        createdAt: true,
        updatedAt: true,
        layanan: {
          select: {
            nama: true,
            estimasi: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Riwayat pengajuan berhasil diambil.",
        total: pengajuan.length,
        data: pengajuan,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Get riwayat pengajuan API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengambil riwayat pengajuan.",
      },
      { status: 500 },
    );
  }
}


export async function POST(request: NextRequest) {
  try {
    const auth = await requireRole("MASYARAKAT");

    if (auth.response) {
      return auth.response;
    }

    const body = await request.json();
    const { layananId, keperluan } = body;

    if (
      typeof layananId !== "string" ||
      typeof keperluan !== "string" ||
      !layananId.trim() ||
      !keperluan.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Layanan dan keperluan wajib diisi.",
        },
        { status: 400 },
      );
    }

    const layanan = await prisma.layanan.findFirst({
      where: {
        id: layananId,
        aktif: true,
      },
      select: {
        id: true,
        nama: true,
      },
    });

    if (!layanan) {
      return NextResponse.json(
        {
          success: false,
          message: "Layanan tidak ditemukan atau tidak aktif.",
        },
        { status: 404 },
      );
    }

    const tanggal = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const nomor = `ES-${tanggal}-${randomBytes(4).toString("hex").toUpperCase()}`;

    const pengajuan = await prisma.pengajuan.create({
      data: {
        nomor,
        userId: auth.user.id,
        layananId: layanan.id,
        keperluan: keperluan.trim(),
        status: "MENUNGGU",
        riwayat: {
          create: {
            status: "MENUNGGU",
            catatan: "Pengajuan surat berhasil dibuat.",
          },
        },
      },
      select: {
        id: true,
        nomor: true,
        keperluan: true,
        status: true,
        createdAt: true,
        layanan: {
          select: {
            nama: true,
          },
        },
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Pengajuan surat berhasil dibuat.",
        data: pengajuan,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Create pengajuan API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat membuat pengajuan surat.",
      },
      { status: 500 },
    );
  }
}
