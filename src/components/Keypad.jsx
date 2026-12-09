import React from "react";
import Button from "./Button";
import "./Keypad.css";

function Keypad({ onButtonClick }) {
  const buttons = [
    "C", "DEL", "÷", "×",
    "7", "8", "9", "-",
    "4", "5", "6", "+",
    "1", "2", "3", "=",
    "0", ".", 
  ];

  return (
    <div className="keypad">
      {buttons.map((label) => (
        <Button
          key={label}
          label={label}
          extraClass={
            ["+", "-", "×", "÷", "="].includes(label)
              ? "operator"
              : ["C", "DEL"].includes(label)
              ? "control"
              : label === "0"
              ? "zero"
              : ""
          }
          onClick={() => onButtonClick(label)}
        />
      ))}
    </div>
  );
}

export default Keypad;
