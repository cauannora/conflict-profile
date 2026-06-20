import { forwardRef } from "react";
import type { Conflict } from "@/data/conflicts";

type ProfileCardProps = {
  imageUrl: string;
  birthYear: number;
  conflict: Conflict & { year: string };
  isClosestMatch: boolean;
};

function getBirthOffsetClause(birthYear: number, conflictYear: number): string {
  const diff = conflictYear - birthYear;
  if (diff === 0) return "the year you were born";
  const years = Math.abs(diff);
  const unit = years === 1 ? "year" : "years";
  return diff > 0 ? `${years} ${unit} after your birth` : `${years} ${unit} before your birth`;
}

const ProfileCard = forwardRef<HTMLDivElement, ProfileCardProps>(
  ({ imageUrl, birthYear, conflict, isClosestMatch }, ref) => {
    const offsetClause = getBirthOffsetClause(birthYear, Number(conflict.year));

    return (
      <div
        ref={ref}
        className="w-full max-w-md mx-auto bg-zinc-950 border-2 border-zinc-800 rounded-lg overflow-hidden font-mono"
      >
        <div className="relative overflow-hidden bg-gradient-to-br from-zinc-900 via-red-950/30 to-black px-5 py-5">
          <span className="absolute -top-3 right-0 text-7xl font-black text-white/5 leading-none select-none">
            {conflict.code}
          </span>

          <div className="flex justify-end mb-4">
            <span className="border border-amber-600/50 bg-black/50 text-amber-500 text-xs font-bold px-3 py-1 rounded-full tracking-widest">
              CLASSIFIED &middot; {conflict.year}
            </span>
          </div>

          <div className="relative flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt="Subject"
              className="w-16 h-16 rounded-full object-cover border-2 border-amber-600/50 flex-shrink-0"
            />
            <div>
              <p className="text-white font-bold text-lg">Born {birthYear}</p>
              <p className="text-amber-500 font-semibold">{conflict.operation}</p>
              <p className="text-zinc-400 text-sm">
                {conflict.country} &middot; {conflict.date}
              </p>
              {isClosestMatch && (
                <p className="text-amber-600 text-xs italic mt-0.5">
                  Closest conflict to your birth year
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="p-5 flex flex-col gap-4">
          <p className="text-zinc-300 text-sm leading-relaxed">
            The year you came into this world, {conflict.narrative} {offsetClause}.
          </p>

          <div className="grid grid-cols-3 gap-2">
            <div className="bg-zinc-900 border border-zinc-800 rounded p-3 text-center">
              <p className="text-white text-base font-bold">{conflict.duration}</p>
              <p className="text-zinc-500 text-[10px] uppercase tracking-wide mt-1">War duration</p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded p-3 text-center">
              <p className="text-white text-base font-bold">{conflict.cost}</p>
              <p className="text-zinc-500 text-[10px] uppercase tracking-wide mt-1">USD spent</p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded p-3 text-center">
              <p className="text-red-500 text-base font-bold">{conflict.outcomeYear}</p>
              <p className="text-zinc-500 text-[10px] uppercase tracking-wide mt-1">
                {conflict.outcomeLabel}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-black border-t border-zinc-800 px-4 py-2 text-center">
          <span className="text-zinc-500 text-[10px] tracking-widest">conflict-profile-gen</span>
        </div>
      </div>
    );
  }
);

ProfileCard.displayName = "ProfileCard";

export default ProfileCard;
