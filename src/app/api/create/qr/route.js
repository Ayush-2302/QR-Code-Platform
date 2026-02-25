import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();

    const { type, data, userId } = body;

    if (!type || !data) {
      return new Response(JSON.stringify({ error: "type & data required" }), {
        status: 400,
      });
    }

    const qr = await QR.create({
      type,
      data,
      userId: userId || null,
    });

    return new Response(JSON.stringify(qr), { status: 201 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
    });
  }
}

export async function GET() {
  try {
    await connectDB();

    const qrs = await QR.find().sort({ createdAt: -1 });

    return new Response(JSON.stringify(qrs), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
    });
  }
}
