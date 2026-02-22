"use client";
import { useForm, SubmitHandler, Controller } from "react-hook-form";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { FolderMinus } from "lucide-react";
import { LoginInput, loginSchema } from "@/app/validators/login.validatos";


export const LoginForm = () => {
    
    const { control, handleSubmit, formState: { errors } } = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        }, 
    });

    function onSubmit(data: LoginInput) {
        toast.success("Formulario enviado con éxito");
        console.log(data);
    }

    return (
        <div className="w-full h-screen flex items-center justify-center">
            <div className="w-1/4 mx-auto bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Card>
                        <CardHeader>
                            <CardTitle className="w-full text-center text-xl font-semibold">Iniciar Sesión</CardTitle>
                            <CardDescription className="w-full italic text-sm text-slate-300 text-center">
                                Por favor, ingresa tus credenciales para continuar.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>

                            <Field className="mb-4">
                                <FieldLabel htmlFor="email">Correo Electrónico</FieldLabel>
                                <Controller
                                    name="email"
                                    control={control}
                                    render={({ field }) => <Input {...field} id="email" type="email" placeholder="correo@ejemplo.com" />}
                                />
                                {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="password">Contraseña</FieldLabel>
                                <Controller
                                    name="password"
                                    control={control}
                                    render={({ field }) => <Input {...field} id="password" type="password" placeholder="********" />}
                                />
                                {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                            </Field>

                            <div className="w-full mt-4">
                                <span className="text-sm text-slate-300 float-right">
                                    ¿Olvidaste tu contraseña?
                                </span>
                            </div>
                            
                        </CardContent>

                        <CardFooter className="w-full">
                            <Button type="submit" className="w-full bg-gray-900 text-white hover:bg-gray-700">
                                Iniciar Sesión
                            </Button>
                        </CardFooter>
                        <div className="w-full text-center space-x-4">
                            <span className="text-sm text-slate-300">¿No tienes una cuenta? </span>
                            <a href="/auth/register" className="text-sm text-blue-500 hover:underline">
                                Regístrate aquí
                            </a>
                        </div>
                    </Card>
                </form>
            </div>
        </div>
    )
};
