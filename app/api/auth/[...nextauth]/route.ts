import EmailProvider from 'next-auth/providers/email';
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const authOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                username: { label: "Username", type: "text", placeholder: "jsmith" },
                password: { label: "Password", type: "password", placeholder: "*********" },
            },
            authorize(credentials: Record<"username" | "password", string> | undefined, req ) {
               console.log(credentials)

               return null

            },
        }),
        EmailProvider({
            server: {
                host: process.env.EMAIL_SERVER_HOST,
                port: Number(process.env.EMAIL_SERVER_PORT),
                auth: {
                    user: process.env.EMAIL_SERVER_USER,
                    pass: process.env.EMAIL_SERVER_PASSWORD,
                },
            },
            from: process.env.EMAIL_FROM,
        }),
    ],
    pages: {
        signIn: "/auth/login",
        newUser: "/auth/register",
        home: "/",
    }    
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST, authOptions };
