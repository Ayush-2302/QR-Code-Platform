import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";

export async function GET(req, { params }) {
  try {
    const { id } = await params;
    await connectDB();

    const qr = await QR.findOne({ _id: id });

    if (!qr) return new Response("Not Found", { status: 404 });

    return new Response(JSON.stringify(qr), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
    });
  }
}

export async function PUT(req, { params }) {
  try {
    const { id } = await params;
    await connectDB();

    const body = await req.json();

    const updated = await QR.findOneAndUpdate(
      { _id: id },
      { $set: body },
      { new: true }
    );

    return new Response(JSON.stringify(updated), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
    });
  }
}

export async function DELETE(req, { params }) {
  try {
    const { id } = await params;
    await connectDB();

    await QR.findOneAndDelete({ _id: id });

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
    });
  }
}
