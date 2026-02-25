import { connectDB } from "@/lib/mongodb";
import QR from "@/models/QR"; // Unified Model
import { headers } from "next/headers";
import { notFound } from "next/navigation";

// Import all previews
import AppPreview from "@/components/qr-hub/previews/AppPreview";
import BusinessPreview from "@/components/qr-hub/previews/BusinessPreview";
import WebsitePreview from "@/components/qr-hub/previews/WebsitePreview";
import QRPDFPreview from "@/components/qr-hub/previews/QRPDFPreview";
import VCardPreview from "@/components/qr-hub/previews/VCardPreview";
import SocialLinksPreview from "@/components/qr-hub/previews/SocialLinksPreview";
import ImagesPreview from "@/components/qr-hub/previews/ImagesPreview";
import VideoPreview from "@/components/qr-hub/previews/VideoPreview";
import AudioPreview from "@/components/qr-hub/previews/AudioPreview";
import FacebookPreview from "@/components/qr-hub/previews/FacebookPreview";
import InstagramPreview from "@/components/qr-hub/previews/InstagramPreview";
import WhatsAppPreview from "@/components/qr-hub/previews/WhatsAppPreview";
import SmsPreview from "@/components/qr-hub/previews/SmsPreview";
import EventPreview from "@/components/qr-hub/previews/EventPreview";
import WifiPreview from "@/components/qr-hub/previews/WifiPreview";
import LocationPreview from "@/components/qr-hub/previews/LocationPreview";
import CouponPreview from "@/components/qr-hub/previews/CouponPreview";
import LinksPreview from "@/components/qr-hub/previews/LinksPreview";
import MenuPreview from "@/components/qr-hub/previews/MenuPreview";

export default async function ViewQR({ params }) {
  const { id } = await params;
  await connectDB();

  let qr = null;
  try {
    qr = await QR.findById(id).lean();
  } catch (e) {
    // Ignore invalid ID
  }

  if (!qr) return notFound();

  const { type, content, data } = qr;
  const qrData = content || data; // Handle both fields

  const renderPreview = () => {
    switch (type) {
      case "app": {
        const storeLinks = [
          qrData.google && { type: "Google", url: qrData.google },
          qrData.apple && { type: "Apple", url: qrData.apple },
          qrData.amazon && { type: "Amazon", url: qrData.amazon },
        ].filter(Boolean);

        return (
          <AppPreview
            logo={qrData.logo}
            appName={qrData.appName}
            developer={qrData.developer}
            description={qrData.description}
            storeLinks={storeLinks}
            primaryColor={
              qrData.primaryColor || (qr.design && qr.design.primaryColor)
            }
            secondaryColor={
              qrData.secondaryColor || (qr.design && qr.design.secondaryColor)
            }
            qrValue={qrData.qrValue || qr.qrUrl} // Use generated URL as value if missing
            isReady={true}
            qrName={qrData.name || qrData.appName}
          />
        );
      }

      case "business":
        return <BusinessPreview data={qr} />;
      case "website":
        return <WebsitePreview data={qr} />;
      case "pdf":
        return <QRPDFPreview data={qr} />;
      case "vcard":
        return <VCardPreview data={qr} />;
      case "social":
      case "social-links": // Handle potential type mismatch
        return <SocialLinksPreview data={qr} />;
      case "images":
        return <ImagesPreview data={qr} />;
      case "video":
        return <VideoPreview data={qr} />;
      case "audio":
      case "mp3":
        return <AudioPreview data={qr} />;
      case "facebook":
        return <FacebookPreview data={qr} />;
      case "instagram":
        return <InstagramPreview data={qr} />;
      case "whatsapp":
        return <WhatsAppPreview data={qr} />;
      case "sms":
        return <SmsPreview data={qr} />;
      case "event":
        return <EventPreview data={qr} />;
      case "wifi":
        return <WifiPreview data={qr} />;
      case "location":
        return <LocationPreview data={qr} />;
      case "coupon":
        return <CouponPreview data={qr} />;
      case "links":
        return <LinksPreview data={qr} />;
      case "menu":
        return <MenuPreview data={qr} />;

      default:
        return (
          <div className="text-center p-10">
            <h1 className="text-2xl font-bold">Preview Not Available</h1>
            <p className="text-muted">
              The QR type "{type}" is not supported yet.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {renderPreview()}
    </div>
  );
}
