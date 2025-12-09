import { useState, type JSX } from "react";
import { languages } from "./languages";
import { randomWord } from "./utils";
import GameStatus from "./components/GameStatus";
import LanguageChips from "./components/LanguageChips";
import Keyboard from "./components/Keyboard";
import NewGameButton from "./components/NewGameButton";
import WordLetters from "./components/WordLetters";

export default function App(): JSX.Element {
  const [currentWord, setCurrentWord] = useState<string>((): string =>
    randomWord()
  );

  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);

  console.log(currentWord);

  const wrongGuessCount: number = guessedLetters.filter(
    (letter: string): boolean => !currentWord.includes(letter)
  ).length;
  console.log(wrongGuessCount);

  const isGameWon: boolean = currentWord
    .split("")
    .every((letter: string): boolean => guessedLetters.includes(letter));
  console.log(isGameWon);

  const isGameLost: boolean = wrongGuessCount >= languages.length - 1;
  const isGameOver: boolean = isGameWon || isGameLost;

  console.log(guessedLetters);

  const startnewgame = (): void => {
    setCurrentWord(randomWord());
    setGuessedLetters([]);
  };

  const lastGuestLetter: string = guessedLetters[guessedLetters.length - 1];
  const isLastGuessIncorrect: boolean | string =
    lastGuestLetter && !currentWord.includes(lastGuestLetter);
  console.log(isLastGuessIncorrect);

  const alphabets = "qwertyuiopasdfghjklzxcvbnm";
  function addGuessedLetter(letter: string): void {
    setGuessedLetters((prevs: string[]): string[] => {
      return prevs.includes(letter) ? prevs : [...prevs, letter];
    });
  }

  return (
    <>
      <div className="flexCols">
        <h1>Assembly: Endgame</h1>
        <p>
          Guess the word within 8 attempts to keep the programming world safe
          from Assembly!
        </p>
      </div>
      <GameStatus
        isGameOver={isGameOver}
        isGameWon={isGameWon}
        isGameLost={isGameLost}
        isLastGuessIncorrect={isLastGuessIncorrect}
        wrongGuessCount={wrongGuessCount}
      />
      <WordLetters
        currentWord={currentWord}
        guessedLetters={guessedLetters}
        isGameOver={isGameOver}
      />
      <LanguageChips languages={languages} wrongGuessCount={wrongGuessCount} />

      <Keyboard
        alphabets={alphabets}
        guessedLetters={guessedLetters}
        currentWord={currentWord}
        isGameOver={isGameOver}
        addGuessedLetter={addGuessedLetter}
      />
      <NewGameButton isGameOver={isGameOver} startnewgame={startnewgame} />
    </>
  );
}
