"use server";

import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";

export type LoginState = { ok: boolean; message: string };

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/admin");

  if (!email || !password) {
    return { ok: false, message: "Introduce tu correo y tu contraseña." };
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: next.startsWith("/admin") ? next : "/admin",
    });
    return { ok: true, message: "Acceso correcto." };
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        ok: false,
        message:
          error.type === "CredentialsSignin"
            ? "Credenciales incorrectas. Revisa el correo y la contraseña."
            : "No se ha podido iniciar sesión. Inténtalo de nuevo.",
      };
    }
    // Next.js redirect errors must be re-thrown so the navigation happens.
    throw error;
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/admin/login" });
}
