import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
import AppPreview from "@/components/qr-hub/previews/AppPreview";

export default async function AppPreviewPage({ params }) {
  await connectDB();

  const qr = await QR.findOne({ id: params.id });

  if (!qr || qr.type !== "app") return notFound();

  return <AppPreview data={qr.data} />;
}
