import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
import FacebookPreview from "@/components/qr-hub/previews/FacebookPreview";

export default async function FacebookPreviewPage({ params }) {
  await connectDB();

  const qr = await QR.findOne({ id: params.id });

  if (!qr || qr.type !== "facebook") return notFound();

  return <FacebookPreview data={qr.data} />;
}
