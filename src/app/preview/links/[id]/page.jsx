import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
import LinksPreview from "@/components/qr-hub/previews/LinksPreview";

export default async function LinksPreviewPage({ params }) {
  await connectDB();

  const qr = await QR.findOne({ id: params.id });

  if (!qr || qr.type !== "links") return notFound();

  return <LinksPreview data={qr.data} />;
}
