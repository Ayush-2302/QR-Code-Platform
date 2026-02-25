import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
import LocationPreview from "@/components/qr-hub/previews/LocationPreview";

export default async function LocationPreviewPage({ params }) {
  await connectDB();

  const qr = await QR.findOne({ id: params.id });

  if (!qr || qr.type !== "location") return notFound();

  return <LocationPreview data={qr.data} />;
}
