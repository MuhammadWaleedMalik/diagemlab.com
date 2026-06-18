import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import connectDB from "@/lib/db";
import { User } from "@/models/User";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret_key_here";

async function verifyAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) return null;

  try {
    const decoded: any = jwt.verify(token, JWT_SECRET);
    if (decoded.role !== "admin") return null;
    return decoded;
  } catch {
    return null;
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await verifyAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Access denied. Admins only." }, { status: 403 });
    }

    const { id } = await params;
    await connectDB();

    const userToDelete = await User.findById(id);
    if (!userToDelete) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    // Do not allow deleting the main admin account
    const adminEmail = (process.env.ADMIN_EMAIL || "admin@gmail.com").toLowerCase();
    if (userToDelete.email.toLowerCase() === adminEmail) {
      return NextResponse.json({ error: "Cannot delete the main administrator account." }, { status: 400 });
    }

    await User.findByIdAndDelete(id);

    return NextResponse.json({ message: "User deleted successfully." }, { status: 200 });
  } catch (error: any) {
    console.error("Admin delete user error:", error);
    return NextResponse.json({ error: "Failed to delete user." }, { status: 500 });
  }
}
