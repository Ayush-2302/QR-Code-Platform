"use client";

import React from "react";
import {
  Globe,
  FileText,
  Image,
  Video,
  Wifi,
  Menu,
  User,
  Music,
  MessageSquare,
  Mail,
  Phone,
  Share2,
  DollarSign,
} from "lucide-react";
import Button from "./ui/Button";

const QRTypeSelector = ({ selectedType, onTypeSelect }) => {
  const types = [
    { key: "url", label: "Website", icon: Globe },
    { key: "pdf", label: "PDF", icon: FileText },
    { key: "image", label: "Image", icon: Image },
    { key: "video", label: "Video", icon: Video },
    { key: "wifi", label: "WiFi", icon: Wifi },
    { key: "menu", label: "Menu", icon: Menu },
    { key: "vcard", label: "vCard", icon: User },
    { key: "mp3", label: "MP3", icon: Music },
    { key: "text", label: "Text", icon: MessageSquare },
    { key: "email", label: "Email", icon: Mail },
    { key: "sms", label: "SMS", icon: Phone },
    { key: "social", label: "Social", icon: Share2 },
    { key: "payment", label: "Payment", icon: DollarSign },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-8">
      {types.map((type) => {
        const Icon = type.icon;
        const isSelected = selectedType === type.key;
        return (
          <Button
            key={type.key}
            variant="ghost"
            onClick={() => onTypeSelect(type.key)}
            className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all duration-200 ${
              isSelected
                ? "border-primary bg-primary/10 shadow-[0_0_15px_rgba(47,134,235,0.2)]"
                : "border-muted hover:border-primary/50 transition-all duration-300 backdrop-blur-xl"
            }`}
          >
            <Icon className="w-8 h-8 text-muted" />
            <span className="text-sm font-medium">{type.label}</span>
          </Button>
        );
      })}
    </div>
  );
};

export default QRTypeSelector;
