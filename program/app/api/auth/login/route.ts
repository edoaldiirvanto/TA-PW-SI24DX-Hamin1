
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/password";
import { createSession } from "@/lib/session";
import { normalizeEmail } from "@/lib/auth-validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const identity =
      typeof body.identity === "string" ? body.identity.trim() : "";

    const password =
      typeof body.password === "string" ? body.password : "";

    if (!identity || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Email atau NIK dan password wajib diisi.",
        },
        { status: 400 },
      );
    }

    const isEmail = identity.includes("@");

    const user = await prisma.user.findFirst({
      where: isEmail
        ? { email: normalizeEmail(identity) }
        : { profil: { is: { nik: identity } } },
      select: {
        id: true,
        email: true,
        passwordHash: true,
        role: true,
        profil: {
          select: {
            nama: true,
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Email/NIK atau password salah.",
        },
        { status: 401 },
      );
    }

    const passwordValid = await verifyPassword(
      password,
      user.passwordHash,
    );

    if (!passwordValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Email/NIK atau password salah.",
        },
        { status: 401 },
      );
    }

    await createSession(user.id);

    return NextResponse.json(
      {
        success: true,
        message: "Login berhasil.",
        user: {
          id: user.id,
          email: user.email,
          nama: user.profil?.nama ?? null,
          role: user.role,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Login API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server.",
      },
      { status: 500 },
    );
  }
}
