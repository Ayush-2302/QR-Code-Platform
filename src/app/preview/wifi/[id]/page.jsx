import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
import WifiPreview from "@/components/qr-hub/previews/WifiPreview";

export default async function WifiPreviewPage({ params }) {
  await connectDB();

  const qr = await QR.findOne({ id: params.id });

  if (!qr || qr.type !== "wifi") return notFound();

  return <WifiPreview data={qr.data} />;
}
