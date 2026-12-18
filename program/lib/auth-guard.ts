
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/session";

type CurrentUser = NonNullable<
  Awaited<ReturnType<typeof getCurrentUser>>
>;

type AuthResult =
  | {
      user: CurrentUser;
      response: null;
    }
  | {
      user: null;
      response: NextResponse;
    };

export async function requireAuth(): Promise<AuthResult> {
  const user = await getCurrentUser();

  if (!user) {
    return {
      user: null,
      response: NextResponse.json(
        {
          success: false,
          message: "Silakan login terlebih dahulu.",
        },
        { status: 401 },
      ),
    };
  }

  return {
    user,
    response: null,
  };
}

export async function requireRole(
  role: CurrentUser["role"],
): Promise<AuthResult> {
  const auth = await requireAuth();

  if (auth.response) {
    return auth;
  }

  if (auth.user.role !== role) {
    return {
      user: null,
      response: NextResponse.json(
        {
          success: false,
          message: "Anda tidak memiliki hak akses.",
        },
        { status: 403 },
      ),
    };
  }

  return auth;
}
