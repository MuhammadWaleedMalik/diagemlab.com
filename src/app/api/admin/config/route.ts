import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import connectDB from "@/lib/db";
import { SiteConfig } from "@/models/SiteConfig";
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

// Public: Get site configuration
export async function GET() {
  try {
    await connectDB();
    let config = await SiteConfig.findOne({});

    if (!config) {
      // Seed default configuration if none exists
      config = await SiteConfig.create({
        contactEmail: "contact@diagemlab.com",
        phone: "+65 1234 5678",
        address: "10 Bayfront Ave, Marina Bay Sands, Singapore 018956",
        instagramUrl: "https://instagram.com/diagemlab",
        facebookUrl: "https://facebook.com/diagemlab",
        whatsappNumber: "+65 1234 5678",
      });
    }

    return NextResponse.json({ config }, { status: 200 });
  } catch (error: any) {
    console.error("Get site config error:", error);
    return NextResponse.json({ error: "Failed to fetch website contact details." }, { status: 500 });
  }
}

// Admin only: Update site configuration
export async function PUT(req: Request) {
  try {
    const admin = await verifyAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Access denied. Admins only." }, { status: 403 });
    }

    const body = await req.json();
    const { contactEmail, phone, address, instagramUrl, facebookUrl, whatsappNumber } = body;

    await connectDB();
    let config = await SiteConfig.findOne({});

    if (!config) {
      config = new SiteConfig();
    }

    if (contactEmail) config.contactEmail = contactEmail;
    if (phone) config.phone = phone;
    if (address) config.address = address;
    if (instagramUrl !== undefined) config.instagramUrl = instagramUrl;
    if (facebookUrl !== undefined) config.facebookUrl = facebookUrl;
    if (whatsappNumber !== undefined) config.whatsappNumber = whatsappNumber;

    await config.save();

    return NextResponse.json({ message: "Website contact info updated successfully.", config }, { status: 200 });
  } catch (error: any) {
    console.error("Update site config error:", error);
    return NextResponse.json({ error: "Failed to update website contact details." }, { status: 500 });
  }
}
