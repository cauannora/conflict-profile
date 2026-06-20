"use client";

import { useRef, useState } from "react";
import UploadForm from "@/components/UploadForm";
import ProfileCard from "@/components/ProfileCard";
import DownloadButton from "@/components/DownloadButton";
import { conflicts, getConflictForYear, type Conflict } from "@/data/conflicts";

type Result = {
  imageUrl: string;
  birthYear: number;
  conflict: Conflict & { year: string };
  isClosestMatch: boolean;
};

export default function Home() {
  const [result, setResult] = useState<Result | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  function handleSubmit(imageUrl: string, birthYear: number) {
    setResult({
      imageUrl,
      birthYear,
      conflict: getConflictForYear(birthYear),
      isClosestMatch: !(String(birthYear) in conflicts),
    });
  }

  function handleReset() {
    setResult(null);
  }

  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-950 text-white py-12 px-4">
      <header className="text-center mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Conflict Profile Card</h1>
        <p className="text-zinc-400 mt-2 max-w-md">
          Upload a photo and your birth year to see which U.S. military conflict
          shaped the year you were born.
        </p>
      </header>

      <main className="w-full flex flex-col items-center gap-8">
        {!result && <UploadForm onSubmit={handleSubmit} />}

        {result && (
          <>
            <ProfileCard
              ref={cardRef}
              imageUrl={result.imageUrl}
              birthYear={result.birthYear}
              conflict={result.conflict}
              isClosestMatch={result.isClosestMatch}
            />
            <div className="flex flex-col items-center gap-3">
              <DownloadButton targetRef={cardRef} />
              <button
                onClick={handleReset}
                className="text-zinc-400 text-sm underline hover:text-white"
              >
                Start over
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
