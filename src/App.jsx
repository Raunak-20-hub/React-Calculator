import React from "react";
import { useState } from "react";
import Display from "./components/Display";
import Keypad from "./components/Keypad";
import { computeResult } from "./utils/calculator";
import "./App.css";

function App() {
  const [value, setValue] = useState("0");
  const [history, setHistory] = useState("");
  const [storedValue, setStoredValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNumber, setWaitingForNumber] = useState(false);
  const [justCalculated, setJustCalculated] = useState(false);

  function handleButton(label) {
    if (label === "C") {
      setValue("0");
      setHistory("");
      setStoredValue(null);
      setOperator(null);
      setWaitingForNumber(false);
      setJustCalculated(false);
      return;
    }

    if (label === "DEL") {
      if (waitingForNumber || justCalculated || value === "Cannot divide by 0") {
        setValue("0");
        setWaitingForNumber(false);
        setJustCalculated(false);
      } else {
        const shortened = value.slice(0, -1);
        setValue(shortened === "" || shortened === "-" ? "0" : shortened);
      }
      return;
    }

    if (["+", "-", "×", "÷"].includes(label)) {
      if (value === "Cannot divide by 0") return;

      if (operator && !waitingForNumber) {
        const result = computeResult(storedValue, value, operator);

        if (result === "Cannot divide by 0") {
          setValue(result);
          setHistory("");
          setStoredValue(null);
          setOperator(null);
          return;
        }

        setStoredValue(String(result));
        setValue(String(result));
        setHistory(`${result} ${label}`);
      } else {
        setStoredValue(value);
        setHistory(`${value} ${label}`);
      }

      setOperator(label);
      setWaitingForNumber(true);
      setJustCalculated(false);
      return;
    }

    if (label === "=") {
      if (!operator || storedValue === null || waitingForNumber) return;

      const result = computeResult(storedValue, value, operator);
      setHistory(`${storedValue} ${operator} ${value} =`);
      setValue(String(result));
      setStoredValue(null);
      setOperator(null);
      setWaitingForNumber(false);
      setJustCalculated(true);
      return;
    }

    if (label === ".") {
      if (waitingForNumber || justCalculated) {
        setValue("0.");
        setWaitingForNumber(false);
        setJustCalculated(false);
      } else if (!value.includes(".")) {
        setValue(value + ".");
      }
      return;
    }

    if (/^[0-9]$/.test(label)) {
      if (waitingForNumber || justCalculated || value === "0" ||
          value === "Cannot divide by 0") {
        setValue(label);
        setWaitingForNumber(false);
        setJustCalculated(false);
      } else if (value.length < 12) {
        setValue(value + label);
      }
    }
  }

  return (
    <main className="app-card">
      <h1>React Calculator</h1>
      <Display history={history} value={value} />
      <Keypad onButtonClick={handleButton} />
    </main>
  );
}

export default App;
