import { z } from "zod";

const usernameRequired = "Συμπλήρωσε το όνομα χρήστη.";
const passwordRequired = "Συμπλήρωσε τον κωδικό σου.";


export const loginSchema = z.object({
  username: z
    .string({ error: usernameRequired })
    .refine((value) => value.trim().length > 0, usernameRequired),
  password: z.string({ error: passwordRequired }).min(1, passwordRequired),
});

export function parseLoginForm(formData: FormData) {
  return loginSchema.safeParse({
    username: formData.get("username"),
    password: formData.get("password"),
  });
}