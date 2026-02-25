import { NextResponse } from "next/server";
import sharp from "sharp";
import QRCode from "react-qr-code";

export const POST = async (request) => {
  try {
    const formData = await request.formData();
    const text = formData.get("text");
    const imageFile = formData.get("image");

    if (
      typeof text !== "string" ||
      !imageFile ||
      typeof imageFile.arrayBuffer !== "function"
    ) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    const qrBuffer = await QRCode.toBuffer(text, {
      errorCorrectionLevel: "H",
      type: "png",
      width: 400,
      margin: 0,
    });

    const imageBuffer = Buffer.from(await imageFile.arrayBuffer());

    // Resize user image to QR size
    const userImageSharp = sharp(imageBuffer).resize(400, 400);

    const userImageResizedBuffer = await userImageSharp.toBuffer();

    // Composite QR code over user image with multiply blend mode
    const composedBuffer = await sharp(userImageResizedBuffer)
      .composite([{ input: qrBuffer, blend: "multiply" }])
      .png()
      .toBuffer();

    return new Response(composedBuffer, {
      headers: {
        "Content-Type": "image/png",
        "Content-Length": composedBuffer.length.toString(),
      },
    });
  } catch (error) {
    console.error("Error generating full QR:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
};
