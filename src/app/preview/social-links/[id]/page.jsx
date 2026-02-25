import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
import SocialLinksPreview from "@/components/qr-hub/previews/SocialLinksPreview";

export default async function SocialLinksPreviewPage({ params }) {
  await connectDB();

  const qr = await QR.findOne({ id: params.id });

  if (!qr || qr.type !== "social-links") return notFound();

  return <SocialLinksPreview data={qr.data} />;
}
