import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
import VCardPreview from "@/components/qr-hub/previews/VCardPreview";

export default async function VCardPreviewPage({ params }) {
  await connectDB();

  const qr = await QR.findOne({ id: params.id });

  if (!qr || qr.type !== "vcard") return notFound();

  return <VCardPreview data={qr.data} />;
}
