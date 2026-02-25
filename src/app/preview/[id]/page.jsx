import { notFound } from "next/navigation";
import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR";

// All Preview Components
import WifiPreview from "@/components/qr-hub/previews/WifiPreview";
import WebsitePreview from "@/components/qr-hub/previews/WebsitePreview";
import MenuPreview from "@/components/qr-hub/previews/MenuPreview";
import BusinessPreview from "@/components/qr-hub/previews/BusinessPreview";
import EventPreview from "@/components/qr-hub/previews/EventPreview";
import SmsPreview from "@/components/qr-hub/previews/SmsPreview";
import VcardPreview from "@/components/qr-hub/previews/VCardPreview";
import LinksPreview from "@/components/qr-hub/previews/LinksPreview";
import VideoPreview from "@/components/qr-hub/previews/VideoPreview";
import FacebookPreview from "@/components/qr-hub/previews/FacebookPreview";
import InstagramPreview from "@/components/qr-hub/previews/InstagramPreview";
import ImageGalleryPreview from "@/components/qr-hub/previews/ImagesPreview";
import CouponPreview from "@/components/qr-hub/previews/CouponPreview";
import AudioPreview from "@/components/qr-hub/previews/AudioPreview";
import AppPreview from "@/components/qr-hub/previews/AppPreview";

export default async function PreviewPage({ params }) {
  await connectDB();

  const qr = await QR.findOne({ _id: params.id });

  if (!qr) return notFound();

  // Support both new 'content' field and legacy 'data' field
  const { type, content, data } = qr;
  const qrData = content || data;

  const previews = {
    wifi: <WifiPreview data={qr} />,
    website: <WebsitePreview data={qr} />,
    menu: <MenuPreview data={qr} />,
    business: <BusinessPreview data={qr} />,
    event: <EventPreview data={qr} />,
    sms: <SmsPreview data={qr} />,
    vcard: <VcardPreview data={qr} />,
    links: <LinksPreview data={qr} />,
    video: <VideoPreview data={qr} />,
    facebook: <FacebookPreview data={qr} />,
    instagram: <InstagramPreview data={qr} />,
    images: <ImageGalleryPreview data={qr} />,
    coupon: <CouponPreview data={qr} />,
    audio: <AudioPreview data={qr} />,
    // AppPreview uses individual props, so we spread the content content
    app: <AppPreview {...(qrData || {})} qrValue={qr.qrUrl} />,
    mp3: <AudioPreview data={qr} />,
  };

  return (
    <div>
      {previews[type] || (
        <div className="text-center text-white text-2xl p-20">
          ⚠️ Unknown QR Type: {type}
        </div>
      )}
    </div>
  );
}
