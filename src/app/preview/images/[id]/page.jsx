import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
import ImagesPreview from "@/components/qr-hub/previews/ImagesPreview";

export default async function ImagesPreviewPage({ params }) {
  await connectDB();

  const qr = await QR.findOne({ id: params.id });

  if (!qr || qr.type !== "images") return notFound();

  return <ImagesPreview data={qr.data} />;
}
