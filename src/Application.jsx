import React, { useState } from "react";
import { languages } from "./languages";
import { getFarewellText, randomWord } from "./utils";

export default function Application() {
  const [currentWord, setCurrentWord] = useState(() => randomWord());
  console.log(currentWord);

  const [guess, setGuess] = useState([]);

  const isWon = currentWord.split("").every((ltt) => guess.includes(ltt));

  const alp = "abcdefghijklmnopqrstuvwxyz";

  const wrongGuessCount = guess.filter(
    (ltt) => !currentWord.split("").includes(ltt)
  ).length;
  console.log(wrongGuessCount);

  const isLost = wrongGuessCount >= languages.length - 1;

  const last = guess[guess.length - 1];
  const isLastIncorrect = last && !currentWord.includes(last);
  console.log(isLastIncorrect);

  const handleClick = (letter) => {
    !guess.includes(letter)
      ? setGuess((prev) => [...prev, letter])
      : setGuess((prev) => [...prev]);
  };
  console.log(guess);

  const renderWord = currentWord.split("").map((curr, index) => (
    <p
      key={index}
      className={`current ${
        guess.includes(curr) ? "" : isLost ? "redback" : ""
      }`}
    >
      {guess.includes(curr)
        ? curr.toUpperCase()
        : isLost
        ? curr.toUpperCase()
        : ""}
    </p>
  ));

  const renderAlp = alp.split("").map((letter) => {
    const isGuessed = guess.includes(letter);
    const isCorrect = isGuessed && currentWord.includes(letter);
    const isWrong = isGuessed && !currentWord.includes(letter);
    return (
      <button
        key={letter}
        disabled={isLost}
        type="button"
        className={`letter ${isCorrect ? "green" : isWrong ? "red" : ""}`}
        onClick={() => handleClick(letter)}
      >
        {letter.toUpperCase()}
      </button>
    );
  });

  const renderStatus = () => {
    if (!(isWon || isLost) && isLastIncorrect) {
      return <p>{getFarewellText(languages[wrongGuessCount - 1].name)}</p>;
    }
    if (isWon) {
      return <h2>You WON !</h2>;
    }
    if (isLost) {
      return <h2>YOU LOST !</h2>;
    }
  };

  const renderLangs = languages.map((lang, index) => (
    <span
      className={`langspan ${wrongGuessCount > index ? "dull" : ""}`}
      key={lang.name}
      style={{ backgroundColor: lang.backgroundColor }}
    >
      {lang.name}
    </span>
  ));

  const startnewgame = () => {
    setGuess([]);
    setCurrentWord(randomWord());
  };
  return (
    <div className="container">
      <div className="status">{renderStatus()}</div>
      <div className="langs">{renderLangs}</div>
      <div className="words">{renderWord}</div>
      <div className="keyboards">{renderAlp}</div>
      <div className="words">
        {(isWon || isLost) && (
          <button type="button" onClick={startnewgame}>
            NEW GAME
          </button>
        )}
      </div>
    </div>
  );
}
