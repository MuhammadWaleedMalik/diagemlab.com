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

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await verifyAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Access denied. Admins only." }, { status: 403 });
    }

    const { id } = await params;
    const body = await req.json();
    const { plan, planStatus } = body;

    await connectDB();

    const user = await User.findById(id);
    if (!user) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    if (plan !== undefined) {
      user.plan = plan;
    }
    if (planStatus !== undefined) {
      user.planStatus = planStatus;
    }

    await user.save();

    return NextResponse.json({
      message: "User plan updated successfully.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        plan: user.plan,
        planStatus: user.planStatus,
      },
    }, { status: 200 });
  } catch (error: any) {
    console.error("Admin update user plan error:", error);
    return NextResponse.json({ error: "Failed to update plan status." }, { status: 500 });
  }
}
