import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import  bcrypt  from "bcrypt";

export async function POST(request: Request) {
    try 
    {
        const { email, password } = await request.json();

        // Check if the user already exists
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return NextResponse.json({ error: "User already exists" }, { status: 400 });
        }
    
        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);
        // Create the user
        const newUser = await prisma.user.create({
            data: {
                email: email,
                password: hashedPassword,
            },
        });

        const { password: _, ...userWithoutPassword } = newUser; // Exclude password from response
        return NextResponse.json({ user: userWithoutPassword }, { status: 201 });
        
    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
