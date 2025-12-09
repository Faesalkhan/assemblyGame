import type { JSX } from "react";

type WordLettersprops = {
  currentWord: string;
  guessedLetters: string[];
  isGameOver: boolean;
};
export default function WordLetters({
  currentWord,
  guessedLetters,
  isGameOver,
}: WordLettersprops) {
  return (
    <div className="flexLabels">
      {currentWord.split("").map(
        (lett: string, index: number): JSX.Element => (
          <span
            key={index}
            className={`letter ${
              guessedLetters.includes(lett) ? "" : isGameOver ? "over" : ""
            }`}
          >
            {guessedLetters.includes(lett)
              ? lett.toUpperCase()
              : isGameOver
              ? lett.toUpperCase()
              : ""}
          </span>
        )
      )}
    </div>
  );
}
