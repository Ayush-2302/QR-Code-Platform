import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
import AudioPreview from "@/components/qr-hub/previews/AudioPreview";

export default async function AudioPreviewPage({ params }) {
  await connectDB();

  const qr = await QR.findOne({ id: params.id });

  if (!qr || qr.type !== "mp3") return notFound();

  return <AudioPreview data={qr.data} />;
}
