import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
import InstagramPreview from "@/components/qr-hub/previews/InstagramPreview";

export default async function InstagramPreviewPage({ params }) {
  await connectDB();

  const qr = await QR.findOne({ id: params.id });

  if (!qr || qr.type !== "instagram") return notFound();

  return <InstagramPreview data={qr.data} />;
}
