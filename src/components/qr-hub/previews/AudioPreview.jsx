"use client";

import React, { useState, useRef, useEffect } from "react";
import MobileLayout from "@/components/qr-hub/MobileLayout";
import QRCode from "react-qr-code";
import { Icon } from "@iconify/react";
import Button from "@/components/ui/Button";
import PreviewTabs from "./PreviewTabs";
import { buildPalette } from "./previewTheme";

export default function AudioPreview({
  data,
  qrValue,
  selectedFont = "GT Walsheim Pro",
}) {
  const [activeTab, setActiveTab] = useState("preview");
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);

  const { design, content } = data || {};
  const { primaryColor, secondaryColor } = design || {};
  const palette = buildPalette({ primaryColor, secondaryColor });

  const {
    title,
    description,
    website,
    buttonText,
    audioUrl,
    coverImage,
    downloadOption,
    uploadedAudio = [],
  } = content || {};

  const resolvedAudioSrc =
    uploadedAudio.length > 0 ? uploadedAudio[0] : audioUrl;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
    };
  }, [resolvedAudioSrc]);

  const handlePlayPause = () => {
    const audio = audioRef.current;
    if (!audio || !resolvedAudioSrc) return;

    isPlaying ? audio.pause() : audio.play();
    setIsPlaying(!isPlaying);
  };

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio) return;
    const newTime = parseFloat(e.target.value);
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto gap-8">
      <PreviewTabs activeTab={activeTab} onChange={setActiveTab} />

      <MobileLayout>
        {activeTab === "preview" ? (
          <div className="relative flex flex-col h-full bg-page p-6">
            {/* 1. Symmetrical Background Waveform */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center items-center gap-1 px-8 opacity-10 pointer-events-none">
              {[...Array(16)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-primary rounded-full transition-all duration-500"
                  style={{
                    height: isPlaying ? `${20 + (i % 4) * 20}%` : "10%",
                    backgroundColor: palette.primary,
                  }}
                />
              ))}
            </div>

            <div className="relative z-10 flex flex-col h-full">
              {/* Cover Art: Global Symmetry Audit */}
              <div className="flex justify-center mt-4 mb-8">
                <div className="relative group">
                  <div className="w-64 h-64 rounded-4xl overflow-hidden shadow-2xl border border-border-strong bg-surface">
                    {coverImage ? (
                      <img
                        src={coverImage}
                        className="w-full h-full object-cover"
                        alt="Cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Icon
                          icon="ph:music-notes-fill"
                          className="text-6xl text-text-subtle"
                        />
                      </div>
                    )}
                  </div>
                  {/* Status Indicator */}
                  {isPlaying && (
                    <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg border-4 border-page">
                      <div className="flex gap-0.5 items-end h-4">
                        <div className="w-1 bg-white animate-bounce h-2" />
                        <div className="w-1 bg-white animate-bounce h-4 [animation-delay:0.2s]" />
                        <div className="w-1 bg-white animate-bounce h-3 [animation-delay:0.4s]" />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Typography Hierarchy */}
              <div className="text-center mb-8">
                <h2
                  className="text-2xl font-bold text-text mb-2 line-clamp-1"
                  style={{ fontFamily: selectedFont }}
                >
                  {title || "Untitled Track"}
                </h2>
                <p
                  className="text-sm text-text-muted px-6 line-clamp-2"
                  style={{ fontFamily: selectedFont }}
                >
                  {description || "No description provided"}
                </p>
              </div>

              {/* Player Component: Systemic Grid */}
              <div className="bg-surface/50 border border-border-line rounded-3xl p-6 backdrop-blur-xl mb-8">
                <div className="space-y-4">
                  <input
                    type="range"
                    min="0"
                    max={duration || 0}
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-1.5 bg-border-line rounded-lg appearance-none cursor-pointer accent-primary"
                    style={{
                      background: `linear-gradient(to right, ${palette.primary} 0%, ${palette.primary} ${(currentTime / duration) * 100}%, var(--border-line) ${(currentTime / duration) * 100}%)`,
                    }}
                  />
                  <div className="flex justify-between text-[10px] font-mono text-text-subtle uppercase tracking-widest">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>

                <div className="flex justify-center items-center gap-8 mt-6">
                  <button className="text-text-muted hover:text-text transition-colors">
                    <Icon icon="ph:rewind-fill" className="text-2xl" />
                  </button>
                  <button
                    onClick={handlePlayPause}
                    className="w-16 h-16 rounded-full flex items-center justify-center transition-transform active:scale-95 shadow-lg"
                    style={{ backgroundColor: palette.primary }}
                  >
                    <Icon
                      icon={isPlaying ? "ph:pause-fill" : "ph:play-fill"}
                      className="text-3xl text-white"
                    />
                  </button>
                  <button className="text-text-muted hover:text-text transition-colors">
                    <Icon icon="ph:fast-forward-fill" className="text-2xl" />
                  </button>
                </div>
              </div>

              {/* Action Group: Visual Weight Anchors */}
              <div className="mt-auto grid gap-3">
                {downloadOption && (
                  <a
                    href={resolvedAudioSrc}
                    download
                    className="flex items-center justify-center gap-2 h-12 bg-text text-page rounded-xl font-bold text-sm shadow-sm transition-all hover:opacity-90"
                    style={{ fontFamily: selectedFont }}
                  >
                    <Icon icon="ph:download-simple-bold" className="text-lg" />
                    Download Audio
                  </a>
                )}
                <a
                  href={website || "#"}
                  target="_blank"
                  className="flex items-center justify-center gap-2 h-12 border border-border-strong bg-surface text-text rounded-xl font-bold text-sm hover:bg-muted transition-colors"
                  style={{ fontFamily: selectedFont }}
                >
                  <Icon icon="ph:arrow-square-out-bold" className="text-lg" />
                  {buttonText || "Learn More"}
                </a>
              </div>
            </div>

            {resolvedAudioSrc && (
              <audio ref={audioRef} src={resolvedAudioSrc} />
            )}
          </div>
        ) : (
          /* QR Tab: Component Symmetry */
          <div className="flex flex-col items-center justify-center h-full p-8">
            <div className="w-full bg-surface border border-border-strong rounded-4xl p-8 shadow-xl flex flex-col items-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                style={{ backgroundColor: `${palette.primary}10` }}
              >
                <Icon
                  icon="ph:broadcast-bold"
                  className="text-3xl"
                  style={{ color: palette.primary }}
                />
              </div>
              <h3 className="text-lg font-bold text-text mb-1">
                Scan to Listen
              </h3>
              <p className="text-sm text-text-muted mb-8">
                Ready for instant playback
              </p>

              <div className="p-4 bg-white rounded-2xl border border-border-line shadow-inner">
                <QRCode value={qrValue || ""} size={200} />
              </div>

              <p className="mt-8 text-[10px] text-text-subtle uppercase tracking-[0.2em]">
                Powered by AudioConnect
              </p>
            </div>
          </div>
        )}
      </MobileLayout>
    </div>
  );
}
