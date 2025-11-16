// import React from "react";
// import placeholderImg from "./assets/photography.jpg";

// export default function App(){
//   const [meme, setMeme] = React.useState({
//     topText : "upper text",
//     bottomText : "bottom text",
//     imgURL : "https://images.pexels.com/photos/34197008/pexels-photo-34197008.jpeg",
//   })
//   const handleChange=(e)=>{
//     // e.target.name === "upper" ? setMeme(prev=> ({...prev,topText:e.target.value})) : setMeme(prev=> ({...prev,bottomText:e.target.value}))
//     const {value,name} = e.currentTarget;
//     setMeme(prev=> ({
//       ...prev,
//       [name] : value
//     }));

//   }
//   return (
//     <div>
//       <div className="myform">
//         <label htmlFor="upper">upper label
//           <input
//           type="text"
//           placeholder="upper line"
//           name="topText"
//           value={meme.topText}
//           onChange={handleChange}
//           />
//         </label>

//         <label htmlFor="bottom">Bottom label
//           <input
//           type="text"
//           name="bottomText"
//           placeholder="bottom line"
//           onChange={handleChange}
//           value={meme.bottomText}
//           />
//         </label>

//         <button type="button">Generate Meme</button>
//         <div className="display">
//           <span className="upper">{meme.topText}</span>
//           <span className="bottom">{meme.bottomText}</span>
//           <img src={meme.imgURL} width={400} alt="placeholder image" />
//         </div>
//       </div>
//     </div>
//   )
// }

import React, { Fragment, useState } from "react";
import data from "./pads";
import Pad from "./Pad";
import { languages } from "./languages";
import { getFarewellText, randomWord } from "./utils";

export default function App() {
  // const [pads, setPads] = React.useState([...data]);
  // const handleClick=(ID)=>{
  //   setPads(prevPads=> prevPads.map(pad=>{
  //     return pad.id===ID ? {...pad,on:!pad.on} : pad
  //   }))
  // }
  // const handleDisable=()=>{
  //   setPads(prevPads=> prevPads.map(pad=>({...pad,on:false})));
  // }

  const [guessedLetters, setGuessedLetters] = useState([]);
  const [currentWord, setCurrentWord] = useState(() => randomWord());
  console.log(currentWord);

  const wrongGuessCount = guessedLetters.filter(
    (letter) => !currentWord.includes(letter)
  ).length;
  console.log(wrongGuessCount);

  const isGameWon = currentWord
    .split("")
    .every((letter) => guessedLetters.includes(letter));
  console.log(isGameWon);

  const isGameLost = wrongGuessCount >= languages.length - 1;
  const isGameOver = isGameWon || isGameLost;

  function addGuessedLetter(letter) {
    setGuessedLetters((prevs) => {
      return prevs.includes(letter) ? prevs : [...prevs, letter];
    });
    // if(!currentWord.includes(letter)){
    //   setWrongGuessCount(wrongGuessCount+1);
    // }
  }

  console.log(guessedLetters);

  const letterElements = currentWord.split("").map((lett, index) => (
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
  ));

  const alphabets = "abcdefghijklmnopqrstuvwxyz";
  const renderApl = alphabets.split("").map((letter) => {
    const isGuessed = guessedLetters.includes(letter);
    const isCorrect = isGuessed && currentWord.includes(letter);
    const isWrong = isGuessed && !currentWord.includes(letter);
    const className = `${isCorrect ? "correct" : isWrong ? "wrong" : ""}`;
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
  });

  const startnewgame = () => {
    setCurrentWord(randomWord());
    setGuessedLetters([]);
  };
  const langs = languages.map((lang, index) => (
    <span
      key={lang.name}
      className={`langs ${wrongGuessCount > index ? "lost" : ""}`}
      style={{ background: lang.backgroundColor }}
    >
      {lang.name}
    </span>
  ));

  const lastGuestLetter = guessedLetters[guessedLetters.length - 1];
  const isLastGuessIncorrect =
    lastGuestLetter && !currentWord.includes(lastGuestLetter);
  console.log(isLastGuessIncorrect);
  function renderGameStatus() {
    if (!isGameOver && isLastGuessIncorrect) {
      return (
        <div className="farewell">
          <h2>Bye...{getFarewellText(languages[wrongGuessCount - 1].name)}</h2>
        </div>
      );
    }
    if (isGameWon) {
      return (
        <div className="won">
          <h2>You win!</h2>
          <p>Well done</p>
        </div>
      );
    }
    if (isGameLost) {
      return (
        <div className="lost">
          <h2>You Lost</h2>
          <p>Better Luck Next time.</p>
        </div>
      );
    }
  }

  return (
    <>
      {/* <div className="container">
      {
        pads.map(pad=> <Pad key={pad.id} id={pad.id} color={pad.color} on={pad.on} handleClick={handleClick}/>)
      }
      <button onClick={handleDisable}>Disable all</button>
      
    </div> */}
      <div className="flexCols">
        <h1>Assembly: Endgame</h1>
        <p>
          Guess the word within 8 attempts to keep the programming world safe
          from Assembly!
        </p>
      </div>
      <div className="flexCols status">{renderGameStatus()}</div>
      <div className="flexLabels">{letterElements}</div>
      <div className="flexLabels">{langs}</div>

      <div className="flex">{renderApl}</div>
      <div className="flexLabels">
        {isGameOver && (
          <button className="newgame" onClick={startnewgame}>
            New Game
          </button>
        )}
      </div>
    </>
  );
}
