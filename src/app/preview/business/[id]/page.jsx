import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
import BusinessPreview from "@/components/qr-hub/previews/BusinessPreview";

export default async function BusinessPreviewPage({ params }) {
  await connectDB();

  const qr = await QR.findOne({ id: params.id });

  if (!qr || qr.type !== "business") return notFound();

  return <BusinessPreview data={qr.data} />;
}
