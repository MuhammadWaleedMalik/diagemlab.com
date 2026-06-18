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
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const lowerEmail = email.toLowerCase();
    const adminEmail = (process.env.ADMIN_EMAIL || "admin@gmail.com").toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || "admin@123456";

    let dbUser = await User.findOne({ email: lowerEmail });

    // Handle Admin check from Env variables (ensuring dynamic synced config)
    if (lowerEmail === adminEmail) {
      if (password === adminPassword) {
        if (!dbUser) {
          // Sync/Create admin user in DB
          const hashedAdminPassword = await bcrypt.hash(adminPassword, 12);
          dbUser = await User.create({
            name: "Main Admin",
            email: adminEmail,
            password: hashedAdminPassword,
            fullName: "System Main Admin",
            description: "Default Platform Administrator",
            experience: "10 Years",
            age: 30,
            role: "admin",
            plan: "none",
            planStatus: "active",
          });
        } else if (dbUser.role !== "admin") {
          // Ensure role is admin
          dbUser.role = "admin";
          await dbUser.save();
        }
      } else {
        // Incorrect password for admin
        return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
      }
    }

    // Normal User check
    if (!dbUser) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    // Compare Password (if not already validated by admin special direct check)
    if (lowerEmail !== adminEmail) {
      const isMatch = await bcrypt.compare(password, dbUser.password);
      if (!isMatch) {
        return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
      }
    }

    // Create JWT
    const token = jwt.sign(
      { id: dbUser._id, email: dbUser.email, role: dbUser.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Set cookie response
    const response = NextResponse.json(
      {
        message: "Logged in successfully",
        user: {
          id: dbUser._id,
          name: dbUser.name,
          email: dbUser.email,
          fullName: dbUser.fullName,
          description: dbUser.description,
          experience: dbUser.experience,
          age: dbUser.age,
          role: dbUser.role,
          plan: dbUser.plan,
          planStatus: dbUser.planStatus,
        },
      },
      { status: 200 }
    );

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: "/",
    });

    return response;
  } catch (error: any) {
    console.error("Login error:", error);
    return NextResponse.json({ error: error.message || "An unexpected error occurred during login." }, { status: 500 });
  }
}
