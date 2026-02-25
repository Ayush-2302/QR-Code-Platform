import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(req) {
  try {
    await connectDB();
    const data = await req.json();

    // Validate generic required fields
    if (!data.type) {
      return NextResponse.json(
        { success: false, error: "QR Type is required" },
        { status: 400 }
      );
    }

    // Create initial document
    const newQr = await QR.create(data);

    // Determine correct host for shareable link
    const host =
      req.headers.get("x-forwarded-host") ||
      req.headers.get("host") ||
      process.env.NEXT_PUBLIC_BASE_URL ||
      "localhost:3000";

    const protocol = process.env.NODE_ENV === "development" ? "http" : "https";

    const fullUrl = `${protocol}://${host}/view/${newQr._id}`;

    // Update the document with the generated QR URL
    const updatedQr = await QR.findByIdAndUpdate(
      newQr._id,
      { qrUrl: fullUrl },
      { new: true }
    );

    return NextResponse.json(
      { success: true, id: newQr._id, qrUrl: fullUrl },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error saving QR:", error);
    return NextResponse.json(
      { success: false, error: "Failed to save data" },
      { status: 500 }
    );
  }
}
