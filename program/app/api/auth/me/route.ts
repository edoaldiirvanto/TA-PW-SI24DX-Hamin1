
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/session";

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Sesi login tidak ditemukan atau sudah berakhir.",
        },
        { status: 401 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Sesi login masih aktif.",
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
    console.error("Auth session check error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat memeriksa sesi.",
      },
      { status: 500 },
    );
  }
}
