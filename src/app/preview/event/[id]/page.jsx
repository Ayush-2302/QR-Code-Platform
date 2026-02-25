import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
import EventPreview from "@/components/qr-hub/previews/EventPreview";

export default async function EventPreviewPage({ params }) {
  await connectDB();

  const qr = await QR.findOne({ id: params.id });

  if (!qr || qr.type !== "event") return notFound();

  return <EventPreview data={qr.data} />;
}
