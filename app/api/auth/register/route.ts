import { NextRequest , NextResponse } from "next/server";
import { connectToDatabase } from "../../../../lib/db";
import User from "../../../../models/user";

export async function POST(request: NextRequest) {
    try {
        const{ email , password } = await request.json()
        if(!email || !password){
            return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
        }

        await connectToDatabase(); // Ensure the database connection is established
        const existingUser = await User.findOne({ email });
        // Check if the user already exists
        // If the user already exists, return an error response
        if(existingUser){
            return NextResponse.json({ error: "User already exists" }, { status: 400 });
        }
        // If the user does not exist, create a new user
        // Create a new user with the provided email and password
       await User.create({ // Create a new user with the provided email and password
            email,
            password
        });

        return NextResponse.json({ message: "User registered successfully" }, { status: 201 });
    }

    catch (error) {
        console.error("Error registering user:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
};