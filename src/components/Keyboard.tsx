import type { JSX } from "react";
type keyboardProps = {
  alphabets: string;
  guessedLetters: string[];
  currentWord: string;
  isGameOver: boolean;
  addGuessedLetter: (letter: string) => void;
};
export default function Keyboard({
  alphabets,
  guessedLetters,
  currentWord,
  isGameOver,
  addGuessedLetter,
}: keyboardProps): JSX.Element {
  return (
    <div className="flex">
      {alphabets.split("").map((letter: string): JSX.Element => {
        const isGuessed: boolean = guessedLetters.includes(letter);
        const isCorrect: boolean = isGuessed && currentWord.includes(letter);
        const isWrong: boolean = isGuessed && !currentWord.includes(letter);
        const className: string = `${
          isCorrect ? "correct" : isWrong ? "wrong" : ""
        }`;
        return (
          <button
            key={letter}
            disabled={isGameOver}
            className={className}
            id={letter.toUpperCase()}
            onClick={() => addGuessedLetter(letter)}
          >
            {letter.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
