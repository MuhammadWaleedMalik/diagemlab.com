import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { User } from "@/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret_key_here";

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const { name, email, password, fullName, description, experience, age } = body;

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Missing required fields: name, email, and password are required." }, { status: 400 });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return NextResponse.json({ error: "User already exists with this email address." }, { status: 409 });
    }

    // Hashing password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Default admin detection from environment variables
    const isAdmin = email.toLowerCase() === (process.env.ADMIN_EMAIL || "admin@gmail.com").toLowerCase();

    // Create user
    const newUser = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      fullName: fullName || "",
      description: description || "",
      experience: experience || "",
      age: Number(age) || 0,
      role: isAdmin ? "admin" : "user",
      plan: "none",
      planStatus: "active",
    });

    // Create JWT
    const token = jwt.sign(
      { id: newUser._id, email: newUser.email, role: newUser.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Set cookie response
    const response = NextResponse.json(
      {
        message: "User registered successfully",
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          fullName: newUser.fullName,
          description: newUser.description,
          experience: newUser.experience,
          age: newUser.age,
          role: newUser.role,
          plan: newUser.plan,
          planStatus: newUser.planStatus,
        },
      },
      { status: 201 }
    );

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: "/",
    });

    return response;
  } catch (error: any) {
    console.error("Signup error:", error);
    return NextResponse.json({ error: error.message || "An unexpected error occurred during signup." }, { status: 500 });
  }
}
