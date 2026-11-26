"use server";

import { AuthError } from "next-auth";
import { z } from "zod";
import { signIn, signOut } from "@/auth";
import { parseLoginForm } from "@/lib/validations/login";


export type LoginState = {
  fieldErrors?: { username?: string[]; password?: string[] };
  message?: string;
};

export async function loginAction(
  _previous: LoginState,
  formData: FormData,
): Promise<LoginState> {
  if (!(formData instanceof FormData)) {
    return { message: "Συμπλήρωσε τα στοιχεία σύνδεσης." };
  }

  const result = parseLoginForm(formData);
  if (!result.success) {
    return { fieldErrors: z.flattenError(result.error).fieldErrors };
  }

  try {
    return await signIn("credentials", { ...result.data, redirectTo: "/" });
  } catch (error) {
    if (!(error instanceof AuthError)) throw error;

    if (error.type === "CredentialsSignin") {
      return { message: "Λάθος όνομα χρήστη ή κωδικός." };
    }

    return { message: "Η σύνδεση απέτυχε. Δοκίμασε ξανά σε λίγο." };
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/" });
}