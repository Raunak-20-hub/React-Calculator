export function computeResult(numStr1, numStr2, op) {
  const firstNumber = Number(numStr1);
  const secondNumber = Number(numStr2);
  let answer;

  if (op === "+") {
    answer = firstNumber + secondNumber;
  } else if (op === "-") {
    answer = firstNumber - secondNumber;
  } else if (op === "×") {
    answer = firstNumber * secondNumber;
  } else if (op === "÷") {
    if (secondNumber === 0) {
      return "Cannot divide by 0";
    }
    answer = firstNumber / secondNumber;
  } else {
    return secondNumber;
  }

  if (!Number.isFinite(answer)) {
    return "Error";
  }

  return Number(answer.toPrecision(10));
}
