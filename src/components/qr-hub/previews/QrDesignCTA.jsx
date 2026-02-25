"use client";
import { Icon } from "@iconify/react";
import Button from "../../ui/Button";
export default function QrDesignCTA({ primaryColor = "#3b82f6" }) {
  return (
    <div className="mt-8 p-5 rounded-2xl border border-border-line bg-muted/50 text-left transition-all hover:bg-muted group">
      <div className="flex items-center gap-2 mb-3">
        <Icon 
          icon="ph:sparkle-bold" 
          className="text-primary text-sm" 
          style={{ color: primaryColor }} 
        />
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-text-subtle">
          Visual Identity
        </span>
      </div>

      <h4 className="text-sm font-bold text-text mb-1 group-hover:text-primary transition-colors">
        Style this QR Code
      </h4>
      <p className="text-xs text-text-muted leading-relaxed mb-5">
        Apply brand colors, custom frames, and your official logo for a high-fidelity handoff.
      </p>

      <Button
        variant="primary"
        onClick={() => window.open("https://qr-code.io/", "_blank")}
        icon={<Icon icon="ph:paint-brush-broad-bold" className="text-lg" />}
        className="w-full h-11 text-xs font-bold uppercase tracking-wider shadow-sm active:scale-[0.98] transition-all"
        style={{ backgroundColor: primaryColor }}
      >
        Open QR Designer
      </Button>
    </div>
  );
}