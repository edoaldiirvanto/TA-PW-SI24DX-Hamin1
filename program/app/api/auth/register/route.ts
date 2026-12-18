
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";
import {
  isValidEmail,
  isValidNIK,
  isValidPassword,
  normalizeEmail,
} from "@/lib/auth-validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const nama =
      typeof body.nama === "string" ? body.nama.trim() : "";
    const nik =
      typeof body.nik === "string" ? body.nik.trim() : "";
    const email =
      typeof body.email === "string"
        ? normalizeEmail(body.email)
        : "";
    const telepon =
      typeof body.telepon === "string" ? body.telepon.trim() : "";
    const alamat =
      typeof body.alamat === "string" ? body.alamat.trim() : "";
    const password =
      typeof body.password === "string" ? body.password : "";

    if (!nama || !nik || !email || !telepon || !alamat || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Semua kolom wajib diisi.",
        },
        { status: 400 },
      );
    }

    if (!isValidNIK(nik)) {
      return NextResponse.json(
        {
          success: false,
          message: "NIK harus terdiri dari 16 digit angka.",
        },
        { status: 400 },
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Format email tidak valid.",
        },
        { status: 400 },
      );
    }

    if (!isValidPassword(password)) {
      return NextResponse.json(
        {
          success: false,
          message: "Password minimal 8 karakter.",
        },
        { status: 400 },
      );
    }

    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email },
          { profil: { is: { nik } } },
        ],
      },
      select: {
        email: true,
        profil: {
          select: { nik: true },
        },
      },
    });

    if (existingUser) {
      const message =
        existingUser.email === email
          ? "Email sudah terdaftar."
          : "NIK sudah terdaftar.";

      return NextResponse.json(
        { success: false, message },
        { status: 409 },
      );
    }

    const passwordHash = await hashPassword(password);

    await prisma.user.create({
      data: {
        email,
        passwordHash,
        role: "MASYARAKAT",
        profil: {
          create: {
            nama,
            nik,
            telepon,
            alamat,
          },
        },
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Registrasi berhasil. Silakan login.",
      },
      { status: 201 },
    );
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Email atau NIK sudah terdaftar.",
        },
        { status: 409 },
      );
    }

    console.error("Register API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server.",
      },
      { status: 500 },
    );
  }
}
