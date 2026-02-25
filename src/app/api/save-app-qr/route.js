import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR"; // Unified Model
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();

    // Create new QR record using unified QR model
    // type = 'app'
    const newQr = await QR.create({
      type: "app",
      content: body, // Store app data in content
      ownerId: body.userId || null, // handle userId if present
      // We can also store design properties at the top level if the schema supports it
      // or rely on them being in 'content' if the QR model is flexible.
      // Assuming 'design' field exists in schema based on previous steps:
      design: {
        primaryColor: body.primaryColor,
        secondaryColor: body.secondaryColor,
        logo: body.logo,
        font: body.font,
      },
    });

    // Determine correct host
    const host =
      req.headers.get("x-forwarded-host") ||
      req.headers.get("host") ||
      process.env.NEXT_PUBLIC_BASE_URL ||
      "localhost:3000";

    const protocol = process.env.NODE_ENV === "development" ? "http" : "https";

    const fullUrl = `${protocol}://${host}/view/${newQr._id}`;

    // Update the QR URL
    await QR.findByIdAndUpdate(newQr._id, { qrUrl: fullUrl }, { new: true });

    return NextResponse.json({ success: true, id: newQr._id }, { status: 201 });
  } catch (error) {
    console.error("Error saving AppQR:", error);
    return NextResponse.json(
      { success: false, error: "Failed to save data" },
      { status: 500 }
    );
  }
}
