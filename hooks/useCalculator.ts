import { useEffect, useRef, useState } from "react";

export enum Operator {
  Add = "+",
  Subtract = "-",
  Multiply = "*",
  Divide = "/",
}
export const useCalculator = () => {
  const [formula, setFormula] = useState("");

  const [number, setNumber] = useState("0");
  const [prevNumber, setPrevNumber] = useState("0");

  const lastOperation = useRef<Operator | null>(null);

  useEffect(() => {
    if (lastOperation.current) {
      const firstFormulaPart = formula.split(" ")[0];
      setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
    } else {
      setFormula(number);
    }
  }, [number, prevNumber]);

  // useEffect(() => {
  //   const subresult = calculateSubresult();
  //   setPrevNumber(subresult);
  // }, [formula]);

  const cleanNumber = () => {
    setNumber("0");
    setPrevNumber("0");
    setFormula("0");
    lastOperation.current = null;
  };

  const toggleSign = () => {
    if (number.includes("-")) {
      return setNumber(number.replace("-", ""));
    }
    setNumber("-" + number);
  };

  const deleteLastEntry = () => {
    if (
      number.length === 1 ||
      (number.length === 2 && number.startsWith("-"))
    ) {
      return setNumber("0");
    }
    setNumber(number.slice(0, -1));
  };
  const setLastNumber = () => {
    calculateResult();
    if (number.endsWith(".")) {
      setPrevNumber(number.slice(0, -1));
    }
    setPrevNumber(number);
    setNumber("0");
  };

  const doOperation = (operator: Operator) => {
    setLastNumber();
    lastOperation.current = operator;
  };

  const calculateSubresult = () => {
    const [firstNumber, operator, secondNumber] = formula.split(" ");
    const num1 = Number(firstNumber);
    const num2 = Number(secondNumber);
    if (isNaN(num2)) return firstNumber;
    switch (operator) {
      case Operator.Add:
        return String(num1 + num2);

      case Operator.Subtract:
        return String(num1 - num2);
      case Operator.Multiply:
        return String(num1 * num2);
      case Operator.Divide:
        return String(num1 / num2);
      default:
        throw new Error(`operation ${operator} not supported`);
    }
  };

  const calculateResult = () => {
    const subresult = calculateSubresult();
    console.log(subresult);

    setFormula(`${subresult}`);
    setNumber(subresult);
    lastOperation.current = null;
    setPrevNumber("0");
  };

  const buildNumber = (numberString: string) => {
    if (number.includes(".") && numberString === ".") return;

    if (number.startsWith("0") || number.startsWith("-0")) {
      if (numberString === ".") {
        return setNumber(number + numberString);
      }
      if (number === "0" && number.includes(".")) {
        return setNumber(number + numberString);
      }
      if (number === "0" && !number.includes(".")) {
        return setNumber(numberString);
      }
    }
    setNumber(number + numberString);
  };
  return {
    formula,
    number,
    prevNumber,
    buildNumber,
    cleanNumber,
    toggleSign,
    deleteLastEntry,
    doOperation,
    calculateSubresult,
    calculateResult,
  };
};
