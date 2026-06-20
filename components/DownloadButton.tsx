"use client";

import { useState, type RefObject } from "react";
import { toBlob } from "html-to-image";

type DownloadButtonProps = {
  targetRef: RefObject<HTMLDivElement | null>;
  fileName?: string;
};

export default function DownloadButton({ targetRef, fileName = "conflict-profile-card.png" }: DownloadButtonProps) {
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDownload() {
    if (!targetRef.current) return;

    setIsDownloading(true);
    setError(null);

    try {
      const blob = await toBlob(targetRef.current, { pixelRatio: 2 });
      if (!blob) throw new Error("Failed to generate image.");

      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = fileName;
      link.href = objectUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(objectUrl);
    } catch (err) {
      console.error("Download failed:", err);
      setError("Couldn't download the card. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        onClick={handleDownload}
        disabled={isDownloading}
        className="bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50 text-white font-semibold py-2.5 px-6 rounded transition-colors border border-zinc-600"
      >
        {isDownloading ? "Saving…" : "Download Card as PNG"}
      </button>
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
