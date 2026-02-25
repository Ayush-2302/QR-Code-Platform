import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
import WebsitePreview from "@/components/qr-hub/previews/WebsitePreview";

export default async function WebsitePreviewPage({ params }) {
  await connectDB();

  const qr = await QR.findOne({ id: params.id });

  if (!qr || qr.type !== "website") return notFound();

  return <WebsitePreview data={qr.data} />;
}
