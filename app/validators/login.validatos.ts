import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().refine((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), {message: "Correo electrónico inválido"}),
  password: z.string().min(8, {message: "La contraseña debe tener al menos 6 caracteres"}),
});

export type LoginInput = z.infer<typeof loginSchema>;