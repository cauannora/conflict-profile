"use client";

import { useState, useRef } from "react";

const MIN_YEAR = 1980;
const MAX_YEAR = 2020;

type UploadFormProps = {
  onSubmit: (imageUrl: string, birthYear: number) => void;
};

export default function UploadForm({ onSubmit }: UploadFormProps) {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [birthYear, setBirthYear] = useState("");
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0] ?? null;
    setError(null);

    if (!selected) {
      setFile(null);
      setPreviewUrl(null);
      return;
    }

    if (!selected.type.startsWith("image/")) {
      setError("Please select an image file.");
      setFile(null);
      setPreviewUrl(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!file || !previewUrl) {
      setError("Please select a profile photo.");
      return;
    }

    const yearNum = Number(birthYear);
    if (!birthYear || !Number.isInteger(yearNum) || yearNum < MIN_YEAR || yearNum > MAX_YEAR) {
      setError(`Birth year must be between ${MIN_YEAR} and ${MAX_YEAR}.`);
      return;
    }

    onSubmit(previewUrl, yearNum);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md mx-auto flex flex-col gap-5 bg-zinc-900 border border-zinc-700 rounded-lg p-6"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="photo" className="text-sm font-semibold text-zinc-300 uppercase tracking-wide">
          Profile Photo
        </label>
        <input
          ref={fileInputRef}
          id="photo"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="text-sm text-zinc-300 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-zinc-700 file:text-white file:cursor-pointer hover:file:bg-zinc-600"
        />
        {previewUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={previewUrl}
            alt="Preview"
            className="mt-2 w-32 h-32 object-cover rounded border border-zinc-700"
          />
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="birthYear" className="text-sm font-semibold text-zinc-300 uppercase tracking-wide">
          Birth Year
        </label>
        <input
          id="birthYear"
          type="number"
          min={MIN_YEAR}
          max={MAX_YEAR}
          placeholder="e.g. 1995"
          value={birthYear}
          onChange={(e) => setBirthYear(e.target.value)}
          className="bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-red-600"
        />
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        className="bg-red-700 hover:bg-red-600 text-white font-semibold py-2.5 rounded transition-colors"
      >
        Generate Conflict Profile
      </button>
    </form>
  );
}
