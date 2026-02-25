import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";
import CouponPreview from "@/components/qr-hub/previews/CouponPreview";

export default async function CouponPreviewPage({ params }) {
  await connectDB();

  const qr = await QR.findOne({ id: params.id });

  if (!qr || qr.type !== "coupon") return notFound();

  return <CouponPreview data={qr.data} />;
}
