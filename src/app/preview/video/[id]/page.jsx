import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
import VideoPreview from "@/components/qr-hub/previews/VideoPreview";

export default async function VideoPreviewPage({ params }) {
  await connectDB();

  const qr = await QR.findOne({ id: params.id });

  if (!qr || qr.type !== "video") return notFound();

  return <VideoPreview data={qr.data} />;
}
