import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
import SmsPreview from "@/components/qr-hub/previews/SmsPreview";

export default async function SmsPreviewPage({ params }) {
  await connectDB();

  const qr = await QR.findOne({ id: params.id });

  if (!qr || qr.type !== "sms") return notFound();

  return <SmsPreview data={qr.data} />;
}
