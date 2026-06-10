import type { GuessFeedback } from "@/types/game";

/**
 * Server-computed proximity feedback for a recognized wrong guess, styled as
 * a field-report slip: "WRONG SUSPECT — but same field, ~300 yrs off…".
 */

function Chip({ hit, children }: { hit: boolean; children: React.ReactNode }) {
  return (
    <span
      className={`rounded-sm border px-2.5 py-0.5 font-type text-xs ${
        hit ? "border-approve/70 font-bold text-approve" : "border-pencil/40 text-pencil"
      }`}
    >
      {children}
    </span>
  );
}

export default function ProximityChips({ feedback }: { feedback: GuessFeedback }) {
  const { guessName, sameCategory, sameRegion, era, yearsApart } = feedback;

  const eraText =
    era === "same"
      ? "same era"
      : `~${(yearsApart ?? 50).toLocaleString()} yrs ${era}`;

  return (
    <div className="paper-sheet mt-3 rotate-[0.5deg] rounded-sm p-3 text-center animate-hint-in">
      <p className="font-type text-[10px] uppercase tracking-[0.3em] text-stamp">
        Wrong suspect
      </p>
      <p className="mt-1 text-xs text-pencil">
        Not <span className="font-bold text-inkwell">{guessName}</span> — but you&apos;re{" "}
        {sameCategory || sameRegion || era === "same" ? "circling" : "far off"}:
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-1.5">
        <Chip hit={sameCategory}>{sameCategory ? "✓ same field" : "✗ different field"}</Chip>
        <Chip hit={sameRegion}>{sameRegion ? "✓ same region" : "✗ different region"}</Chip>
        <Chip hit={era === "same"}>{era === "same" ? "✓ same era" : `⏳ ${eraText}`}</Chip>
      </div>
    </div>
  );
}
