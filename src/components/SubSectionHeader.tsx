import { ArrowLeft } from "lucide-react";
import type { StudioSectionId } from "../types/studio";

interface SubSectionHeaderProps {
  section: Exclude<StudioSectionId, "jft">;
  onBackToBunpo?: () => void;
}

export function SubSectionHeader({
  section,
  onBackToBunpo,
}: SubSectionHeaderProps) {
  if (section === "bunpo") {
    return (
      <div className="lj-section-head">
        <p className="lj-section-eyebrow">
          Step by Step, Master Structure · Choose Your Grammar Studio
        </p>
        <h1 className="lj-section-title">GRAMMAR · A1–C3</h1>
      </div>
    );
  }

  if (section === "tango") {
    return (
      <div className="lj-section-head">
        <p className="lj-section-eyebrow">
          Build Your Lexicon · 5000 Words &amp; Spaced Repetition
        </p>
        <h1 className="lj-section-title">VOCABULARY · 5000 WORDS</h1>
      </div>
    );
  }

  if (section === "choukai") {
    return (
      <div className="lj-container" style={{ marginBottom: "1.5rem" }}>
        <div>
          <div className="lj-section-eyebrow">
            Listening Tracks, Subtitles &amp; Video Studio
          </div>
          <h1 className="lj-section-title mt-1">LISTENING · IELTS &amp; SPEECH</h1>
        </div>
      </div>
    );
  }

  if (section === "mocktest") {
    return (
      <div className="lj-container" style={{ marginBottom: "1.5rem" }}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="lj-section-eyebrow">
              Grammar Mock Test · IELTS A1–C3 (EN / UR)
            </div>
            <h1 className="lj-section-title mt-1">
              GRAMMAR MOCK TEST · A1–C3
            </h1>
          </div>
          {onBackToBunpo && (
            <button
              type="button"
              onClick={onBackToBunpo}
              className="lj-tab-btn text-xs"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Grammar</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  if (section === "books") {
    return (
      <div className="lj-container" style={{ marginBottom: "1.5rem" }}>
        <div>
          <div className="lj-section-eyebrow">
            IELTS Academic Reading Workbook &amp; Strategy Reader
          </div>
          <h1 className="lj-section-title mt-1">READING WORKBOOK · IELTS</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="lj-container" style={{ marginBottom: "1.5rem" }}>
      <div>
        <div className="lj-section-eyebrow">IELTS Academic &amp; General Reading · A1–C3</div>
        <h1 className="lj-section-title mt-1">IELTS READING · PASSAGES</h1>
      </div>
    </div>
  );
}
