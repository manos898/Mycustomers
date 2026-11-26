import { z } from "zod";

export const createClientSchema = z.object({
  name: z.string().min(2, "Το όνομα πρέπει να έχει τουλάχιστον 2 χαρακτήρες."),
  website: z.string().trim().optional(),
  phone: z.string().trim().optional(),
  email: z.email({ message: "Το email δεν είναι έγκυρο." }),
  username: z.string().min(3, "Το username πρέπει να έχει τουλάχιστον 3 χαρακτήρες."),
  password: z.string().min(6, "Ο κωδικός πρέπει να έχει τουλάχιστον 6 χαρακτήρες."),
  totalHours: z.coerce.number().min(0, "Οι ώρες δεν μπορούν να είναι αρνητικές."),
});

export type CreateClientInput = z.infer<typeof createClientSchema>;

//UPDATE CLIENT INFO
export const updateClientInfoSchema = z.object({
  clientId: z.string().min(1, "Missing client id."),
  name: z.string().min(2, "Το όνομα πρέπει να έχει τουλάχιστον 2 χαρακτήρες."),
  email: z.email("Το email δεν είναι έγκυρο.").optional().or(z.literal("")),
  phone: z.string().trim().optional(),
  website: z.string().trim().optional(),
});

export type UpdateClientInfoInput = z.infer<typeof updateClientInfoSchema>;

export const updateClientPasswordSchema = z.object({
    clientId: z.string().min(1, "Missing client id."),
    password: z.string().min(6, "Ο κωδικός πρέπει να έχει τουλάχιστον 6 χαρακτήρες."),
    confirmPassword: z.string().min(6, "Η επιβεβαίωση κωδικού είναι υποχρεωτική."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Οι κωδικοί δεν ταιριάζουν.",
    path: ["confirmPassword"],
  });

export type UpdateClientPasswordInput = z.infer<
  typeof updateClientPasswordSchema
>;

//CHANGE PACKAGE HOURS
export const updateClientPackageSchema = z.object({
  clientId: z.string().min(1, "Missing client id."),
  packageId: z.string().min(1, "Missing package id."),

  hoursToAdd: z.coerce
    .number()
    .int("Οι ώρες πρέπει να είναι ακέραιος αριθμός.")
    .min(0, "Οι ώρες δεν μπορούν να είναι αρνητικές."),

  minutesToAdd: z.coerce
    .number()
    .int("Τα λεπτά πρέπει να είναι ακέραιος αριθμός.")
    .min(0, "Τα λεπτά δεν μπορούν να είναι αρνητικά.")
    .max(59, "Τα λεπτά πρέπει να είναι από 0 έως 59."),

  status: z.enum(["ACTIVE", "EXPIRED", "PAUSED"]),
});

export type UpdateClientPackageInput = z.infer<
  typeof updateClientPackageSchema
>;

export const createTimeLogSchema = z
  .object({
    clientId: z.string().min(1, "Missing client id."),
    packageId: z.string().min(1, "Missing package id."),

    title: z
      .string()
      .min(2, "Ο τίτλος πρέπει να έχει τουλάχιστον 2 χαρακτήρες."),

    description: z.string().trim().optional(),

    hours: z.coerce
      .number()
      .int("Οι ώρες πρέπει να είναι ακέραιος αριθμός.")
      .min(0, "Οι ώρες δεν μπορούν να είναι αρνητικές."),

    minutes: z.coerce
      .number()
      .int("Τα λεπτά πρέπει να είναι ακέραιος αριθμός.")
      .min(0, "Τα λεπτά δεν μπορούν να είναι αρνητικά.")
      .max(59, "Τα λεπτά πρέπει να είναι από 0 έως 59."),
  })
  .refine((data) => data.hours > 0 || data.minutes > 0, {
    message: "Πρέπει να συμπληρώσεις χρόνο.",
    path: ["minutes"],
  });

export type CreateTimeLogInput = z.infer<typeof createTimeLogSchema>;