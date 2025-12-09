import type { JSX } from "react";
import type { Language } from "../languages";

type LangProps = {
  languages: Language[];
  wrongGuessCount: number;
};
export default function LanguageChips({
  languages,
  wrongGuessCount,
}: LangProps): JSX.Element {
  return (
    <div className="flexLabels">
      {languages.map(
        (lang: Language, index: number): JSX.Element => (
          <span
            key={lang.name}
            className={`langs ${wrongGuessCount > index ? "lost" : ""}`}
            style={{ background: lang.backgroundColor }}
          >
            {lang.name}
          </span>
        )
      )}
    </div>
  );
}
