"use client";
import React, { useState } from "react";
import { Icon } from "@iconify/react";
import Link from "next/link";
import MobileLayoutContext from "./qr-hub/MobileLayoutContext";

import AppPreview from "./qr-hub/previews/AppPreview";
import AudioPreview from "./qr-hub/previews/AudioPreview";
import BusinessPreview from "./qr-hub/previews/BusinessPreview";
import CouponPreview from "./qr-hub/previews/CouponPreview";
import EventPreview from "./qr-hub/previews/EventPreview";
import FacebookPreview from "./qr-hub/previews/FacebookPreview";
import ImagesPreview from "./qr-hub/previews/ImagesPreview";
import InstagramPreview from "./qr-hub/previews/InstagramPreview";
import LinksPreview from "./qr-hub/previews/LinksPreview";
import LocationPreview from "./qr-hub/previews/LocationPreview";
import MenuPreview from "./qr-hub/previews/MenuPreview";
import QRPDFPreview from "./qr-hub/previews/QRPDFPreview";
import SmsPreview from "./qr-hub/previews/SmsPreview";
import SocialLinksPreview from "./qr-hub/previews/SocialLinksPreview";
import VCardPreview from "./qr-hub/previews/VCardPreview";
import VideoPreview from "./qr-hub/previews/VideoPreview";
import WebsitePreview from "./qr-hub/previews/WebsitePreview";
import WhatsAppPreview from "./qr-hub/previews/WhatsAppPreview";
import WifiPreview from "./qr-hub/previews/WifiPreview";

const qrTypes = [
  {
    title: "App",
    icon: "ic:round-phone-android",
    link: "/qr/app",
    description: "Link to your app on different app stores.",
    component: AppPreview,
  },
  {
    title: "Audio",
    icon: "ic:round-audiotrack",
    link: "/qr/audio",
    description: "Share a sound file or a song.",
    component: AudioPreview,
  },
  {
    title: "Business",
    icon: "ic:round-business",
    link: "/qr/business",
    description: "Display your business information.",
    component: BusinessPreview,
  },
  {
    title: "Coupon",
    icon: "ic:round-local-offer",
    link: "/qr/coupon",
    description: "Offer discounts and promotions.",
    component: CouponPreview,
  },
  {
    title: "Event",
    icon: "ic:round-event",
    link: "/qr/event",
    description: "Promote an event and provide details.",
    component: EventPreview,
  },
  {
    title: "Facebook",
    icon: "logos:facebook",
    link: "/qr/facebook",
    description: "Link to your Facebook page.",
    component: FacebookPreview,
    isLogo: true,
  },
  {
    title: "Images",
    icon: "ic:round-photo-library",
    link: "/qr/images",
    description: "Create a gallery of images.",
    component: ImagesPreview,
  },
  {
    title: "Instagram",
    icon: "skill-icons:instagram",
    link: "/qr/instagram",
    description: "Link to your Instagram profile.",
    component: InstagramPreview,
    isLogo: true,
  },
  {
    title: "Links",
    icon: "ic:round-link",
    link: "/qr/links",
    description: "Share a list of links.",
    component: LinksPreview,
  },
  {
    title: "Location",
    icon: "ic:round-location-on",
    link: "/qr/location",
    description: "Show a location on a map.",
    component: LocationPreview,
  },
  {
    title: "Menu",
    icon: "ic:round-restaurant-menu",
    link: "/qr/menu",
    description: "Display a restaurant or service menu.",
    component: MenuPreview,
  },
  {
    title: "PDF",
    icon: "ic:round-picture-as-pdf",
    link: "/qr/pdf",
    description: "Share a PDF file.",
    component: QRPDFPreview,
  },
  {
    title: "SMS",
    icon: "ic:round-sms",
    link: "/qr/sms",
    description: "Send a pre-filled SMS message.",
    component: SmsPreview,
  },
  {
    title: "Social Links",
    icon: "ic:round-group",
    link: "/qr/social-links",
    description: "A page with all your social media profiles.",
    component: SocialLinksPreview,
  },
  {
    title: "VCard",
    icon: "ic:round-person",
    link: "/qr/vcard",
    description: "Share your contact information.",
    component: VCardPreview,
  },
  {
    title: "Video",
    icon: "ic:round-videocam",
    link: "/qr/video",
    description: "Share a video.",
    component: VideoPreview,
  },
  {
    title: "Website",
    icon: "ic:round-web",
    link: "/qr/website",
    description: "Link to a website.",
    component: WebsitePreview,
  },
  {
    title: "WhatsApp",
    icon: "logos:whatsapp-icon",
    link: "/qr/whatsapp",
    description: "Start a WhatsApp chat.",
    component: WhatsAppPreview,
    isLogo: true,
  },
  {
    title: "WiFi",
    icon: "ic:round-wifi",
    link: "/qr/wifi",
    description: "Share your WiFi network credentials.",
    component: WifiPreview,
  },
];

export default function QRMenu() {
  const [hoveredItem, setHoveredItem] = useState(qrTypes[0]);

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">
          Choose Your QR Code Type
        </h2>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Side: Grid of QR Types */}
          <div className="w-full lg:w-2/3">
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {qrTypes.map((qr) => (
                <Link
                  href={qr.link}
                  key={qr.title}
                  onMouseEnter={() => setHoveredItem(qr)}
                >
                  <div className="rounded-xl p-4 flex flex-col items-center justify-center text-center transition-all duration-300 backdrop-blur-xl group h-full min-h-[110px] border border-muted hover:border-primary/50 shadow-sm hover:shadow-xl">
                    <Icon
                      icon={qr.icon}
                      className={`text-3xl mb-2 group-hover:scale-110 transition-transform ${qr.isLogo ? "" : "text-primary"}`}
                    />
                    <h3 className="text-sm font-bold text-white leading-tight">
                      {qr.title}
                    </h3>
                    <p className="text-text-muted text-xs mt-1 leading-snug wrap-break-word whitespace-normal">
                      {qr.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Right Side: Mobile View Preview */}
          <div className="hidden lg:block w-1/3 sticky top-8">
            <MobileLayoutContext.Provider value={{ isEmbedded: true }}>
              <div className="flex justify-center transition-all duration-300 ease-in-out">
                {hoveredItem && hoveredItem.component ? (
                  <div className="[&>div>div:first-child]:hidden scale-[0.9]">
                    <hoveredItem.component />
                  </div>
                ) : (
                  <div className="h-[600px] flex items-center justify-center text-muted">
                    Hover to preview
                  </div>
                )}
              </div>
            </MobileLayoutContext.Provider>
          </div>
        </div>
      </div>
    </section>
  );
}
