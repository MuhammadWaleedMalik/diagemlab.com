import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import connectDB from "@/lib/db";
import { User } from "@/models/User";
import { Payment } from "@/models/Payment";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret_key_here";

async function verifyUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) return null;

  try {
    const decoded: any = jwt.verify(token, JWT_SECRET);
    return decoded;
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  try {
    const session = await verifyUser();
    if (!session) {
      return NextResponse.json({ error: "Access denied. Please log in to complete checkout." }, { status: 401 });
    }

    const body = await req.json();
    const { plan, cardName, cardNumber, expiry, amount } = body;

    if (!plan || !cardName || !cardNumber || !expiry || !amount) {
      return NextResponse.json({ error: "All payment and plan details are required." }, { status: 400 });
    }

    // Verify it is a valid plan
    if (!["basic", "standard", "premium"].includes(plan.toLowerCase())) {
      return NextResponse.json({ error: "Invalid plan selected." }, { status: 400 });
    }

    await connectDB();

    // Check user exists
    const user = await User.findById(session.id);
    if (!user) {
      return NextResponse.json({ error: "User profile not found." }, { status: 404 });
    }

    if (user.role === "admin") {
      return NextResponse.json({ error: "Administrators cannot purchase pricing plans." }, { status: 400 });
    }

    // Capture last 4 digits for test database storage
    const cleanedCardNumber = cardNumber.replace(/\s+/g, "");
    const cardLast4 = cleanedCardNumber.slice(-4);

    // Save the checkout record
    const payment = await Payment.create({
      userId: user._id,
      plan: plan.toLowerCase(),
      cardName,
      cardLast4,
      expiry,
      amount: Number(amount),
    });

    // Update user plan details
    user.plan = plan.toLowerCase();
    user.planStatus = "active";
    await user.save();

    return NextResponse.json({
      message: "Checkout successful! Package purchased.",
      payment: {
        id: payment._id,
        plan: payment.plan,
        cardLast4: payment.cardLast4,
        amount: payment.amount,
      },
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        plan: user.plan,
        planStatus: user.planStatus,
      },
    }, { status: 201 });
  } catch (error: any) {
    console.error("Checkout processing error:", error);
    return NextResponse.json({ error: "Failed to process test checkout." }, { status: 500 });
  }
}
