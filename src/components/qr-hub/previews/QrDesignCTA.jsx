"use client";
import { Icon } from "@iconify/react";
import Button from "@/components/ui/Button";
export default function QrDesignCTA({ primaryColor = "#3b82f6" }) {
  return (
    <div className="mt-6 p-4 rounded-2xl border border-border-line bg-muted/40 text-center">
      <h4 className="text-sm font-bold text-text mb-3">Style QR</h4>

      <Button
        variant="primary"
        onClick={() => window.open("https://qr-code-platform-blond.vercel.app", "_blank")}
        icon={<Icon icon="ph:paint-brush-broad-bold" className="text-lg" />}
        className="w-full h-10 text-xs font-bold uppercase tracking-wider"
        style={{ backgroundColor: primaryColor }}
      >
        Open Designer
      </Button>
    </div>
  );
}