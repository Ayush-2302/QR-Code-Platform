import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
import MenuPreview from "@/components/qr-hub/previews/MenuPreview";

export default async function MenuPreviewPage({ params }) {
  await connectDB();

  const qr = await QR.findOne({ id: params.id });

  if (!qr || qr.type !== "menu") return notFound();

  return <MenuPreview data={qr.data} />;
}
