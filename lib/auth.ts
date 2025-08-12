import { NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import DiscordProvider from "next-auth/providers/discord";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectToDatabase } from "./db";
import User from "../models/user";
import bcrypt from "bcryptjs";


export const authOptions: NextAuthOptions =
{
    providers:
        [
            GitHubProvider({
                clientId: process.env.GITHUB_ID,
                clientSecret: process.env.GITHUB_SECRET
            }),
            // Add more providers as needed
            GoogleProvider({
                clientId: process.env.GOOGLE_CLIENT_ID,
                clientSecret: process.env.GOOGLE_CLIENT_SECRET
            }),
            DiscordProvider({
                clientId: process.env.DISCORD_CLIENT_ID ?? "",
                clientSecret: process.env.DISCORD_CLIENT_SECRET ?? "",
            }),
            CredentialsProvider({
                name: "Credentials",
                credentials:
                {
                    email: { label: "Email", type: "text", placeholder: "Email" },
                    password: { label: "Password", type: "text", placeholder: "Password" }
                },
                async authorize(credentials) 
                {
                    if (!credentials?.email || !credentials?.password) {// Validate credentials     
                        throw new Error("Email and password are required");
                    }
                    try {
                        await connectToDatabase(); // Ensure the database connection is established
                        const user = await User.findOne({ email: credentials.email })
                        if (!user) {
                            throw new Error("User not found");
                        }
                        const isValid = await bcrypt.compare(credentials.password, user.password); // Compare the provided password with the hashed password in the database
                        if (!isValid) {
                            throw new Error("Invalid password");
                        }
                        return {
                            id: user._id.toString(), // Return the user object with the id , why we used toString()? Because _id is an ObjectId and we need to convert it to a string for the session
                            email: user.email,
                        } // Return
                    } catch (error) {
                        console.error("Error in authorize:", error);
                        throw new Error("Authorization failed");
                    }
                }
                
            }),
        ],
    callbacks: {
        async jwt({token,user}){
            if(user){
                token.id=user.id
            }
            return token;
        },
        async session({session,token}){
            if(session.user){
                session.user.id=token.id as string;
            }
            return session;
        }

    },
    pages:{
        signIn: "/login",
        error: "/login",
    },
    session:{
        strategy: "jwt",
        maxAge: 15*60,// what is maxAge? maxAge is the maximum age of the session in seconds, here it is set to 30 days
    },
    secret: process.env.NEXTAUTH_SECRET,
};