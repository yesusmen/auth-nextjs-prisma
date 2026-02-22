import { z } from 'zod';

export const registerSchema = z.object({
    firstName: z.string().min(2, {message: "El campo Nombre es requerido"}),    
    lastName: z.string().min(2, {message: "El campo Apellido es requerido"}),
    email: z.string().refine((value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), {message: "Correo electrónico inválido"}),
    password: z.string().min(6, {message: "La contraseña debe tener al menos 6 caracteres"}),
});

export type RegisterInput = z.infer<typeof registerSchema>;