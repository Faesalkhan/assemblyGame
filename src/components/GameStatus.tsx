import type { JSX } from "react";
import { languages } from "../languages";
import { getFarewellText } from "../utils";

type gameStatusProps = {
  isGameOver: boolean;
  isGameWon: boolean;
  isGameLost: boolean;
  isLastGuessIncorrect: boolean | string;
  wrongGuessCount: number;
};
export default function GameStatus(props: gameStatusProps): JSX.Element {
  function renderGameStatus() {
    if (!props.isGameOver && props.isLastGuessIncorrect) {
      return (
        <div className="farewell">
          <h3>
            Bye...{getFarewellText(languages[props.wrongGuessCount - 1].name)}
          </h3>
        </div>
      );
    }
    if (props.isGameWon) {
      return (
        <div className="won">
          <h2>You win!</h2>
          <p>Well done</p>
        </div>
      );
    }
    if (props.isGameLost) {
      return (
        <div className="lost">
          <h2>You Lost</h2>
          <p>Better Luck Next time.</p>
        </div>
      );
    }
  }

  return <div className="flexCols status">{renderGameStatus()}</div>;
}
